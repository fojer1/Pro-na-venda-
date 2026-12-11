export type LiveVoiceState =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'speaking'
  | 'error';

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return window.btoa(binary);
}

function downsampleTo16k(
  input: Float32Array,
  inputSampleRate: number
): Int16Array {
  const targetRate = 16000;
  if (inputSampleRate === targetRate) {
    const pcm = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const clamped = Math.max(-1, Math.min(1, input[i]));
      pcm[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    }
    return pcm;
  }

  const ratio = inputSampleRate / targetRate;
  const outputLength = Math.max(1, Math.round(input.length / ratio));
  const pcm = new Int16Array(outputLength);
  for (let i = 0; i < outputLength; i++) {
    const srcIndex = i * ratio;
    const low = Math.floor(srcIndex);
    const high = Math.min(input.length - 1, low + 1);
    const weight = srcIndex - low;
    const sample = input[low] * (1 - weight) + input[high] * weight;
    const clamped = Math.max(-1, Math.min(1, sample));
    pcm[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  return pcm;
}

export function isAudioContextSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
  );
}

export function isLiveVoiceSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  return Boolean(
    window.isSecureContext &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      isAudioContextSupported() &&
      typeof WebSocket !== 'undefined'
  );
}

export function isAudioDictationSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  return Boolean(
    window.isSecureContext &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      typeof MediaRecorder !== 'undefined'
  );
}

export function formatMicrophoneErrorMessage(error: unknown): string {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    return 'O microfone exige uma ligação segura (HTTPS). O modo de texto continua disponível normalmente.';
  }

  const name =
    error instanceof DOMException
      ? error.name
      : error instanceof Error
        ? error.name
        : '';

  if (
    name === 'NotAllowedError' ||
    name === 'PermissionDeniedError' ||
    name === 'SecurityError'
  ) {
    return 'Permissão do microfone negada ou bloqueada pelo navegador. Pode continuar a usar o PRO AI normalmente em modo de texto.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'Nenhum microfone foi encontrado neste dispositivo. O modo de texto continua disponível normalmente.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'O microfone está a ser utilizado por outra aplicação. Feche-a ou continue a conversar em modo de texto.';
  }
  if (name === 'OverconstrainedError') {
    return 'As definições de áudio deste dispositivo não são compatíveis. Continue em modo de texto.';
  }

  if (error instanceof Error && error.message.trim()) {
    return `${error.message} O modo de texto continua disponível.`;
  }

  return 'Não foi possível aceder ao microfone neste navegador. Pode continuar a usar o PRO AI em modo de texto.';
}

function createAudioContext(sampleRate: number): AudioContext {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) {
    throw new Error(
      'Este navegador não suporta reprodução/captura de áudio em tempo real.'
    );
  }
  try {
    return new AudioCtx({ sampleRate });
  } catch {
    return new AudioCtx();
  }
}

/**
 * Reprodutor contínuo de áudio PCM 24kHz (16-bit LE mono) sem cortes entre chunks.
 */
class Pcm24kPlayer {
  private ctx: AudioContext | null = null;
  private nextStartTime = 0;
  private activeSources = new Set<AudioBufferSourceNode>();
  private onSpeakingChange?: (speaking: boolean) => void;

  constructor(onSpeakingChange?: (speaking: boolean) => void) {
    this.onSpeakingChange = onSpeakingChange;
  }

  async ensureReady(): Promise<void> {
    if (!this.ctx) {
      this.ctx = createAudioContext(24000);
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  enqueueBase64Chunk(base64Pcm: string): void {
    if (!this.ctx) {
      this.ctx = createAudioContext(24000);
    }
    const bytes = base64ToUint8Array(base64Pcm);
    const sampleCount = Math.floor(bytes.byteLength / 2);
    if (sampleCount <= 0) return;

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const floatSamples = new Float32Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      const int16 = view.getInt16(i * 2, true);
      floatSamples[i] = int16 / 32768;
    }

    const buffer = this.ctx.createBuffer(1, sampleCount, 24000);
    buffer.copyToChannel(floatSamples, 0);

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.ctx.destination);

    const now = this.ctx.currentTime;
    if (this.nextStartTime < now + 0.02) {
      this.nextStartTime = now + 0.02;
    }

    this.activeSources.add(source);
    if (this.activeSources.size === 1) {
      this.onSpeakingChange?.(true);
    }

    source.onended = () => {
      this.activeSources.delete(source);
      if (this.activeSources.size === 0) {
        this.onSpeakingChange?.(false);
      }
    };

    source.start(this.nextStartTime);
    this.nextStartTime += buffer.duration;
  }

  stopAll(): void {
    for (const source of this.activeSources) {
      try {
        source.stop();
      } catch {
        // Ignore already stopped source
      }
    }
    this.activeSources.clear();
    if (this.ctx) {
      this.nextStartTime = this.ctx.currentTime;
    } else {
      this.nextStartTime = 0;
    }
    this.onSpeakingChange?.(false);
  }

  async close(): Promise<void> {
    this.stopAll();
    if (this.ctx) {
      try {
        await this.ctx.close();
      } catch {
        // Ignore close errors
      }
      this.ctx = null;
    }
  }
}

export interface LiveVoiceClientCallbacks {
  onStateChange: (state: LiveVoiceState) => void;
  onInputTranscript: (text: string) => void;
  onOutputTranscript: (text: string) => void;
  onTurnComplete: () => void;
  onError: (message: string) => void;
  onClose: () => void;
}

/**
 * Sessão bidirecional de conversa por voz em tempo real via WebSocket -> Gemini Live.
 */
export class LiveVoiceClient {
  private ws: WebSocket | null = null;
  private inputCtx: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private processor: ScriptProcessorNode | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private muteGain: GainNode | null = null;
  private player: Pcm24kPlayer;
  private muted = false;
  private closed = false;
  private callbacks: LiveVoiceClientCallbacks;

  constructor(callbacks: LiveVoiceClientCallbacks) {
    this.callbacks = callbacks;
    this.player = new Pcm24kPlayer((isSpeaking) => {
      if (this.closed) return;
      this.callbacks.onStateChange(isSpeaking ? 'speaking' : 'listening');
    });
  }

  async connect(): Promise<void> {
    this.callbacks.onStateChange('connecting');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function' ||
      !isAudioContextSupported() ||
      (typeof window !== 'undefined' && !window.isSecureContext)
    ) {
      const msg = formatMicrophoneErrorMessage(null);
      this.callbacks.onStateChange('error');
      throw new Error(msg);
    }

    try {
      await this.player.ensureReady();
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (err) {
      this.callbacks.onStateChange('error');
      throw new Error(formatMicrophoneErrorMessage(err));
    }

    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProtocol}//${window.location.host}/api/pro-ai/live`;

    await new Promise<void>((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      let settled = false;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };

          if (msg.type === 'ready') {
            this.startMicStreaming();
            this.callbacks.onStateChange('listening');
            if (!settled) {
              settled = true;
              resolve();
            }
          } else if (msg.type === 'audio' && msg.data) {
            this.player.enqueueBase64Chunk(msg.data);
          } else if (msg.type === 'input_transcript' && msg.text) {
            this.callbacks.onInputTranscript(msg.text);
          } else if (msg.type === 'output_transcript' && msg.text) {
            this.callbacks.onOutputTranscript(msg.text);
          } else if (msg.type === 'interrupted') {
            this.player.stopAll();
          } else if (msg.type === 'turn_complete') {
            this.callbacks.onTurnComplete();
          } else if (msg.type === 'error') {
            const errMsg =
              msg.message || 'Erro na ligação de voz com o assistente PRO AI.';
            this.callbacks.onStateChange('error');
            this.callbacks.onError(errMsg);
            if (!settled) {
              settled = true;
              reject(new Error(errMsg));
            }
          } else if (msg.type === 'closed') {
            void this.disconnect();
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onerror = () => {
        const errMsg = 'Falha na ligação WebSocket para conversa por voz.';
        this.callbacks.onStateChange('error');
        if (!settled) {
          settled = true;
          reject(new Error(errMsg));
        } else {
          this.callbacks.onError(errMsg);
        }
      };

      ws.onclose = () => {
        if (!this.closed) {
          void this.disconnect();
        }
      };
    });
  }

  private startMicStreaming(): void {
    if (!this.mediaStream || !this.ws) return;
    this.inputCtx = createAudioContext(16000);
    if (this.inputCtx.state === 'suspended') {
      void this.inputCtx.resume();
    }

    this.sourceNode = this.inputCtx.createMediaStreamSource(this.mediaStream);
    this.processor = this.inputCtx.createScriptProcessor(4096, 1, 1);
    this.muteGain = this.inputCtx.createGain();
    this.muteGain.gain.value = 0;

    const sampleRate = this.inputCtx.sampleRate;

    this.processor.onaudioprocess = (event) => {
      if (this.closed || this.muted) return;
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

      const channelData = event.inputBuffer.getChannelData(0);
      const pcm16 = downsampleTo16k(channelData, sampleRate);
      const bytes = new Uint8Array(
        pcm16.buffer,
        pcm16.byteOffset,
        pcm16.byteLength
      );
      const base64 = uint8ArrayToBase64(bytes);
      this.ws.send(JSON.stringify({ type: 'audio', data: base64 }));
    };

    this.sourceNode.connect(this.processor);
    this.processor.connect(this.muteGain);
    this.muteGain.connect(this.inputCtx.destination);
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  sendTextMessage(text: string): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN && text.trim()) {
      this.ws.send(JSON.stringify({ type: 'text', text: text.trim() }));
    }
  }

  async disconnect(): Promise<void> {
    if (this.closed) return;
    this.closed = true;

    try {
      this.processor?.disconnect();
      this.sourceNode?.disconnect();
      this.muteGain?.disconnect();
    } catch {
      // Ignore disconnect errors
    }

    if (this.mediaStream) {
      for (const track of this.mediaStream.getTracks()) {
        track.stop();
      }
      this.mediaStream = null;
    }

    if (this.inputCtx) {
      try {
        await this.inputCtx.close();
      } catch {
        // Ignore close errors
      }
      this.inputCtx = null;
    }

    await this.player.close();

    if (this.ws) {
      try {
        if (
          this.ws.readyState === WebSocket.OPEN ||
          this.ws.readyState === WebSocket.CONNECTING
        ) {
          this.ws.close();
        }
      } catch {
        // Ignore ws close errors
      }
      this.ws = null;
    }

    this.callbacks.onStateChange('idle');
    this.callbacks.onClose();
  }
}

/**
 * Gravador simples para ditar uma pergunta pontual no modo de texto.
 */
export class AudioDictationRecorder {
  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private mimeType = 'audio/webm';

  async start(): Promise<void> {
    if (!isAudioDictationSupported()) {
      throw new Error(
        typeof window !== 'undefined' && !window.isSecureContext
          ? 'A gravação de áudio exige uma ligação HTTPS segura. Continue a escrever no campo de texto.'
          : 'A gravação de áudio não é suportada neste navegador. Pode continuar a escrever no modo de texto.'
      );
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      throw new Error(formatMicrophoneErrorMessage(err));
    }
    const preferredTypes = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg',
    ];
    const supportedType = preferredTypes.find((type) =>
      MediaRecorder.isTypeSupported(type)
    );

    this.chunks = [];
    this.recorder = supportedType
      ? new MediaRecorder(this.stream, { mimeType: supportedType })
      : new MediaRecorder(this.stream);
    this.mimeType = this.recorder.mimeType || supportedType || 'audio/webm';

    this.recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        this.chunks.push(event.data);
      }
    };

    this.recorder.start();
  }

  async stop(): Promise<{ audioBase64: string; mimeType: string }> {
    const recorder = this.recorder;
    const stream = this.stream;
    this.recorder = null;
    this.stream = null;

    if (!recorder) {
      throw new Error('Nenhuma gravação ativa.');
    }

    const blob = await new Promise<Blob>((resolve) => {
      recorder.onstop = () => {
        resolve(new Blob(this.chunks, { type: this.mimeType }));
      };
      recorder.stop();
    });

    if (stream) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
    }

    const buffer = await blob.arrayBuffer();
    const audioBase64 = uint8ArrayToBase64(new Uint8Array(buffer));
    return { audioBase64, mimeType: this.mimeType };
  }

  cancel(): void {
    if (this.recorder && this.recorder.state !== 'inactive') {
      try {
        this.recorder.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
    }
    this.recorder = null;
    this.stream = null;
    this.chunks = [];
  }
}

export interface ActiveAudioPlayback {
  stop: () => void;
  finished: Promise<void>;
}

/**
 * Reproduz um ficheiro WAV (base64) devolvido pelo endpoint /api/pro-ai/tts.
 */
export function playWavBase64(
  audioBase64: string,
  mimeType = 'audio/wav'
): ActiveAudioPlayback {
  const bytes = base64ToUint8Array(audioBase64);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  const audio = new Audio(objectUrl);

  let cleaned = false;
  const cleanup = () => {
    if (!cleaned) {
      cleaned = true;
      URL.revokeObjectURL(objectUrl);
    }
  };

  const finished = new Promise<void>((resolve, reject) => {
    audio.onended = () => {
      cleanup();
      resolve();
    };
    audio.onerror = () => {
      cleanup();
      reject(new Error('Não foi possível reproduzir o áudio da resposta.'));
    };
    audio.play().catch((err) => {
      cleanup();
      reject(
        err instanceof Error
          ? err
          : new Error('O navegador bloqueou a reprodução automática de áudio.')
      );
    });
  });

  const stop = () => {
    try {
      audio.pause();
      audio.currentTime = 0;
    } finally {
      cleanup();
    }
  };

  return { stop, finished };
}

export function isBrowserSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Reproduz texto utilizando a síntese de voz local do navegador (pt-PT / pt-BR)
 * como contingência declarada quando a quota de TTS neural na nuvem estiver esgotada.
 */
export function speakWithBrowserSynthesis(text: string): ActiveAudioPlayback {
  if (!isBrowserSpeechSynthesisSupported()) {
    return {
      stop: () => undefined,
      finished: Promise.reject(
        new Error('Este navegador não suporta síntese de voz local.')
      ),
    };
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  // Split long lesson text by sentences so browser speech synthesis plays reliably
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  const chunks = sentences.length > 0 ? sentences : [text.trim()];

  let cancelled = false;

  const finished = new Promise<void>((resolve, reject) => {
    const voices = synth.getVoices();
    const ptVoice =
      voices.find((v) => v.lang.toLowerCase() === 'pt-pt') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('pt'));

    let idx = 0;
    const speakNext = () => {
      if (cancelled) {
        resolve();
        return;
      }
      if (idx >= chunks.length) {
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = ptVoice?.lang || 'pt-PT';
      if (ptVoice) {
        utterance.voice = ptVoice;
      }
      utterance.rate = 1.0;

      utterance.onend = () => {
        idx += 1;
        speakNext();
      };
      utterance.onerror = () => {
        if (cancelled) {
          resolve();
        } else {
          reject(
            new Error('Não foi possível reproduzir o áudio local no navegador.')
          );
        }
      };

      synth.speak(utterance);
    };

    speakNext();
  });

  const stop = () => {
    cancelled = true;
    try {
      synth.cancel();
    } catch {
      // Ignore cancel errors
    }
  };

  return { stop, finished };
}
