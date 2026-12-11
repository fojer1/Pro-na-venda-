import {
  AlertCircle,
  CheckCircle2,
  History,
  Keyboard,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Plus,
  Search,
  Send,
  Settings2,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  FormEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import proAiEmblemImg from '../assets/images/pro_ai_emblem_1796675019903.jpg';
import {
  API_KEY_MISSING_MESSAGE,
  buildProAiCapabilities,
  fetchProAiBackendStatus,
  messagesToHistoryTurns,
  ProAiApiError,
  ProAiBackendStatus,
  sendPromptToProAi,
  synthesizeProAiSpeech,
  transcribeProAiAudio,
} from '../services/aiService';
import {
  ActiveAudioPlayback,
  AudioDictationRecorder,
  formatMicrophoneErrorMessage,
  isAudioDictationSupported,
  isBrowserSpeechSynthesisSupported,
  isLiveVoiceSupported,
  LiveVoiceClient,
  LiveVoiceState,
  playWavBase64,
  speakWithBrowserSynthesis,
} from '../services/voiceSession';
import {
  ChatMessage,
  CommunicationMode,
  ConversationSession,
} from '../types/app';

const STORAGE_KEY = 'pro_na_venda_pro_ai_sessions_v2';

const SUGGESTED_PROMPTS = [
  'Como responder quando o cliente diz que o preço está alto?',
  'Qual a melhor estrutura para a primeira chamada de prospeção?',
  'Vamos treinar uma simulação de venda? Faz o papel de cliente difícil.',
];

function formatTime(date: Date): string {
  return date.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createInitialSession(): ConversationSession {
  const now = new Date();
  const timestamp = formatTime(now);
  return {
    id: `sessao-${now.getTime()}`,
    title: 'Mentoria PRO AI',
    createdAt: now.toISOString(),
    updatedAt: timestamp,
    messages: [
      {
        id: 'msg-intro',
        role: 'assistant',
        content:
          'Olá! Sou o PRO AI, o seu mentor especialista em vendas do PRO NA VENDA. Pode escrever as suas dúvidas abaixo, ditar mensagens pelo microfone ou selecionar o modo Voz para conversarmos diretamente por áudio em tempo real. Sobre que desafio comercial quer trabalhar hoje?',
        timestamp,
        mode: 'text',
        ttsAvailable: true,
      },
    ],
  };
}

function loadSavedSessions(): ConversationSession[] {
  if (typeof window === 'undefined') {
    return [createInitialSession()];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [createInitialSession()];
    }
    const parsed = JSON.parse(raw) as ConversationSession[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return [createInitialSession()];
  } catch {
    return [createInitialSession()];
  }
}

export function ProAiView() {
  const [sessions, setSessions] = useState<ConversationSession[]>(() =>
    loadSavedSessions()
  );
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const initial = loadSavedSessions();
    return initial[0].id;
  });
  const [communicationMode, setCommunicationMode] =
    useState<CommunicationMode>(() =>
      isLiveVoiceSupported() ? 'voice' : 'text'
    );
  const [autoSpeakResponses, setAutoSpeakResponses] = useState(false);
  const [inputText, setInputText] = useState('');
  const [historySearch, setHistorySearch] = useState('');
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [showIntegrationPanel, setShowIntegrationPanel] = useState(false);

  const [backendStatus, setBackendStatus] = useState<ProAiBackendStatus | null>(
    null
  );
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isRecordingDictation, setIsRecordingDictation] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);

  // TTS Playback state
  const [loadingAudioMsgId, setLoadingAudioMsgId] = useState<string | null>(
    null
  );
  const [playingAudioMsgId, setPlayingAudioMsgId] = useState<string | null>(
    null
  );

  // Live Voice Conversation state
  const [liveState, setLiveState] = useState<LiveVoiceState>('idle');
  const [isLiveMuted, setIsLiveMuted] = useState(false);
  const [liveInputPreview, setLiveInputPreview] = useState('');
  const [liveOutputPreview, setLiveOutputPreview] = useState('');
  const [emblemError, setEmblemError] = useState(false);

  // Refs to avoid stale closures in audio/WebSocket callbacks
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const activeSessionIdRef = useRef<string>(activeSessionId);
  const liveClientRef = useRef<LiveVoiceClient | null>(null);
  const liveInputBufferRef = useRef<string>('');
  const liveOutputBufferRef = useRef<string>('');
  const activeAudioRef = useRef<ActiveAudioPlayback | null>(null);
  const ttsCacheRef = useRef<
    Map<string, { audioBase64: string; mimeType: string }>
  >(new Map());
  const dictationRecorderRef = useRef<AudioDictationRecorder | null>(null);

  useEffect(() => {
    activeSessionIdRef.current = activeSessionId;
  }, [activeSessionId]);

  useEffect(() => {
    let active = true;
    fetchProAiBackendStatus()
      .then((status) => {
        if (!active) return;
        setBackendStatus(status);
        if (!status.services.liveVoice && !liveClientRef.current) {
          setCommunicationMode('text');
        }
      })
      .catch(() => {
        if (active) {
          setBackendStatus(null);
          setCommunicationMode('text');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions]);

  // Cleanup live session, dictation, and active audio on unmount
  useEffect(() => {
    return () => {
      void liveClientRef.current?.disconnect();
      dictationRecorderRef.current?.cancel();
      activeAudioRef.current?.stop();
    };
  }, []);

  const capabilities = useMemo(
    () => buildProAiCapabilities(backendStatus),
    [backendStatus]
  );

  const activeSession =
    sessions.find((session) => session.id === activeSessionId) ?? sessions[0];

  const filteredSessions = useMemo(() => {
    const query = historySearch.trim().toLowerCase();
    if (!query) return sessions;
    return sessions.filter(
      (session) =>
        session.title.toLowerCase().includes(query) ||
        session.messages.some((msg) =>
          msg.content.toLowerCase().includes(query)
        )
    );
  }, [sessions, historySearch]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages.length, liveInputPreview, liveOutputPreview]);

  const appendMessageToSession = useCallback(
    (sessionId: string, msg: ChatMessage, updateTitleWith?: string) => {
      const timeLabel = msg.timestamp;
      setSessions((prev) =>
        prev.map((session) => {
          if (session.id !== sessionId) return session;
          const hasUserMsg = session.messages.some((m) => m.role === 'user');
          const nextTitle =
            !hasUserMsg && updateTitleWith
              ? updateTitleWith.slice(0, 42) +
                (updateTitleWith.length > 42 ? '…' : '')
              : session.title;
          return {
            ...session,
            title: nextTitle,
            updatedAt: timeLabel,
            messages: [...session.messages, msg],
          };
        })
      );
    },
    []
  );

  const stopActiveAudio = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.stop();
      activeAudioRef.current = null;
    }
    setPlayingAudioMsgId(null);
  }, []);

  const playMessageAudio = useCallback(
    async (msgId: string, content: string, manualTrigger = true) => {
      if (playingAudioMsgId === msgId) {
        stopActiveAudio();
        return;
      }

      stopActiveAudio();
      setErrorBanner(null);
      setLoadingAudioMsgId(msgId);

      try {
        let cached = ttsCacheRef.current.get(msgId);
        if (!cached) {
          cached = await synthesizeProAiSpeech(content);
          ttsCacheRef.current.set(msgId, cached);
        }

        setLoadingAudioMsgId(null);
        setPlayingAudioMsgId(msgId);
        const playback = playWavBase64(cached.audioBase64, cached.mimeType);
        activeAudioRef.current = playback;
        await playback.finished;
        if (activeAudioRef.current === playback) {
          activeAudioRef.current = null;
          setPlayingAudioMsgId(null);
        }
      } catch (err) {
        setLoadingAudioMsgId(null);
        setPlayingAudioMsgId(null);

        const canFallbackToBrowserVoice =
          err instanceof ProAiApiError &&
          (err.status === 429 ||
            err.status === 503 ||
            err.code === 'QUOTA_EXCEEDED' ||
            err.code === 'TTS_UNAVAILABLE' ||
            err.code === 'API_KEY_NOT_CONFIGURED');

        if (canFallbackToBrowserVoice) {
          setAutoSpeakResponses(false);
          if (manualTrigger && isBrowserSpeechSynthesisSupported()) {
            setErrorBanner(
              `${err.message} A reproduzir com a voz local do navegador.`
            );
            try {
              setPlayingAudioMsgId(msgId);
              const localPlayback = speakWithBrowserSynthesis(content);
              activeAudioRef.current = localPlayback;
              await localPlayback.finished;
              if (activeAudioRef.current === localPlayback) {
                activeAudioRef.current = null;
                setPlayingAudioMsgId(null);
              }
            } catch {
              setPlayingAudioMsgId(null);
            }
            return;
          }
        }

        setErrorBanner(
          err instanceof Error
            ? err.message
            : 'Não foi possível reproduzir o áudio desta resposta.'
        );
      }
    },
    [playingAudioMsgId, stopActiveAudio]
  );

  const commitLiveTurnBuffers = useCallback(() => {
    const targetSessionId = activeSessionIdRef.current;
    const spokenUser = liveInputBufferRef.current.trim();
    const spokenAi = liveOutputBufferRef.current.trim();
    const nowLabel = formatTime(new Date());

    if (spokenUser) {
      appendMessageToSession(
        targetSessionId,
        {
          id: `user-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'user',
          content: spokenUser,
          timestamp: nowLabel,
          mode: 'voice',
          ttsAvailable: false,
        },
        spokenUser
      );
      liveInputBufferRef.current = '';
      setLiveInputPreview('');
    }

    if (spokenAi) {
      appendMessageToSession(targetSessionId, {
        id: `ai-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        content: spokenAi,
        timestamp: nowLabel,
        mode: 'voice',
        ttsAvailable: true,
      });
      liveOutputBufferRef.current = '';
      setLiveOutputPreview('');
    }
  }, [appendMessageToSession]);

  const stopLiveConversation = useCallback(async () => {
    commitLiveTurnBuffers();
    if (liveClientRef.current) {
      const client = liveClientRef.current;
      liveClientRef.current = null;
      await client.disconnect();
    }
    setLiveState('idle');
    setIsLiveMuted(false);
    setLiveInputPreview('');
    setLiveOutputPreview('');
  }, [commitLiveTurnBuffers]);

  const startLiveConversation = useCallback(async () => {
    if (liveClientRef.current) {
      await stopLiveConversation();
      return;
    }

    stopActiveAudio();
    setErrorBanner(null);
    liveInputBufferRef.current = '';
    liveOutputBufferRef.current = '';
    setLiveInputPreview('');
    setLiveOutputPreview('');
    setIsLiveMuted(false);

    const client = new LiveVoiceClient({
      onStateChange: (state) => {
        setLiveState(state);
      },
      onInputTranscript: (chunk) => {
        liveInputBufferRef.current = `${liveInputBufferRef.current} ${chunk}`.trim();
        setLiveInputPreview(liveInputBufferRef.current);
      },
      onOutputTranscript: (chunk) => {
        // When AI starts replying, commit user's spoken turn first if buffered
        if (liveInputBufferRef.current.trim() && !liveOutputBufferRef.current) {
          const userSpoken = liveInputBufferRef.current.trim();
          appendMessageToSession(
            activeSessionIdRef.current,
            {
              id: `user-live-${Date.now()}`,
              role: 'user',
              content: userSpoken,
              timestamp: formatTime(new Date()),
              mode: 'voice',
              ttsAvailable: false,
            },
            userSpoken
          );
          liveInputBufferRef.current = '';
          setLiveInputPreview('');
        }
        liveOutputBufferRef.current = `${liveOutputBufferRef.current}${chunk}`;
        setLiveOutputPreview(liveOutputBufferRef.current);
      },
      onTurnComplete: () => {
        commitLiveTurnBuffers();
      },
      onError: (msg) => {
        setErrorBanner(msg);
      },
      onClose: () => {
        commitLiveTurnBuffers();
        liveClientRef.current = null;
        setLiveState('idle');
      },
    });

    if (!isLiveVoiceSupported()) {
      setCommunicationMode('text');
      setErrorBanner(formatMicrophoneErrorMessage(null));
      return;
    }

    if (backendStatus && !backendStatus.configured) {
      setCommunicationMode('text');
      setErrorBanner(
        `${API_KEY_MISSING_MESSAGE} O modo de texto continua disponível para navegar.`
      );
      return;
    }

    if (backendStatus && !backendStatus.services.liveVoice) {
      setCommunicationMode('text');
      setErrorBanner(
        'A conversa por voz em tempo real requer o servidor ativo (Cloud Run). Pode continuar a conversar normalmente em modo de texto.'
      );
      return;
    }

    liveClientRef.current = client;

    try {
      await client.connect();
    } catch (err) {
      liveClientRef.current = null;
      setLiveState('idle');
      setCommunicationMode('text');
      setErrorBanner(
        err instanceof Error
          ? `${err.message} O modo de texto continua ativo abaixo.`
          : 'Não foi possível iniciar a conversa por voz. O modo de texto continua ativo abaixo.'
      );
    }
  }, [
    appendMessageToSession,
    backendStatus,
    commitLiveTurnBuffers,
    stopActiveAudio,
    stopLiveConversation,
  ]);

  const toggleLiveMute = () => {
    const nextMuted = !isLiveMuted;
    setIsLiveMuted(nextMuted);
    liveClientRef.current?.setMuted(nextMuted);
  };

  const handleModeSwitch = async (nextMode: CommunicationMode) => {
    if (nextMode === 'voice') {
      if (!isLiveVoiceSupported()) {
        setCommunicationMode('text');
        setErrorBanner(formatMicrophoneErrorMessage(null));
        return;
      }
      if (backendStatus && !backendStatus.configured) {
        setCommunicationMode('text');
        setErrorBanner(API_KEY_MISSING_MESSAGE);
        return;
      }
      if (backendStatus && !backendStatus.services.liveVoice) {
        setCommunicationMode('text');
        setErrorBanner(
          'A conversa por voz em tempo real não está disponível em hospedagem estática. Continue a usar o modo de texto normalmente.'
        );
        return;
      }
    }
    if (nextMode === 'text' && liveClientRef.current) {
      await stopLiveConversation();
    }
    setCommunicationMode(nextMode);
  };

  const handleNewConversation = () => {
    if (liveClientRef.current) {
      void stopLiveConversation();
    }
    stopActiveAudio();

    const now = new Date();
    const newSession: ConversationSession = {
      id: `sessao-${now.getTime()}`,
      title: `Nova conversa · ${formatTime(now)}`,
      createdAt: now.toISOString(),
      updatedAt: formatTime(now),
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setMobileHistoryOpen(false);
    setErrorBanner(null);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (sessionId === activeSessionId && liveClientRef.current) {
      void stopLiveConversation();
    }
    setSessions((prev) => {
      const remaining = prev.filter((item) => item.id !== sessionId);
      if (remaining.length === 0) {
        const fresh = createInitialSession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === sessionId) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const submitMessage = async (
    rawPrompt: string,
    modeUsed: CommunicationMode = communicationMode
  ) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || isSending) return;

    // If a live voice session is active, forward the typed message straight into the voice conversation!
    if (liveClientRef.current && liveState !== 'idle') {
      const timeLabel = formatTime(new Date());
      appendMessageToSession(
        activeSession.id,
        {
          id: `user-${Date.now()}`,
          role: 'user',
          content: trimmed,
          timestamp: timeLabel,
          mode: 'text',
          ttsAvailable: false,
        },
        trimmed
      );
      setInputText('');
      liveClientRef.current.sendTextMessage(trimmed);
      return;
    }

    setErrorBanner(null);
    const now = new Date();
    const timeLabel = formatTime(now);
    const currentSession = activeSession;
    const historyTurns = messagesToHistoryTurns(currentSession.messages);

    const userMessage: ChatMessage = {
      id: `user-${now.getTime()}`,
      role: 'user',
      content: trimmed,
      timestamp: timeLabel,
      mode: modeUsed,
      ttsAvailable: false,
    };

    appendMessageToSession(currentSession.id, userMessage, trimmed);
    setInputText('');
    setIsSending(true);

    try {
      const replyText = await sendPromptToProAi(trimmed, historyTurns);
      const replyId = `ai-${Date.now()}`;
      const assistantMessage: ChatMessage = {
        id: replyId,
        role: 'assistant',
        content: replyText,
        timestamp: formatTime(new Date()),
        mode: modeUsed,
        ttsAvailable: true,
      };

      appendMessageToSession(currentSession.id, assistantMessage);

      if (autoSpeakResponses) {
        void playMessageAudio(replyId, replyText, false);
      }
    } catch (err) {
      setErrorBanner(
        err instanceof Error
          ? err.message
          : 'Não foi possível obter resposta do PRO AI.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitMessage(inputText);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void submitMessage(inputText);
    }
  };

  const handleMicrophoneClick = async () => {
    setErrorBanner(null);

    // In Voice Mode, clicking the mic starts or stops the real-time voice conversation
    if (communicationMode === 'voice') {
      await startLiveConversation();
      return;
    }

    // In Text Mode, clicking the mic records a voice message, transcribes it, and sends it
    if (isRecordingDictation) {
      const recorder = dictationRecorderRef.current;
      dictationRecorderRef.current = null;
      setIsRecordingDictation(false);

      if (!recorder) return;

      setIsTranscribing(true);
      try {
        const { audioBase64, mimeType } = await recorder.stop();
        const transcript = await transcribeProAiAudio(audioBase64, mimeType);
        if (!transcript) {
          setErrorBanner(
            'Não foi detetada fala no áudio gravado. Tente novamente mais perto do microfone.'
          );
          return;
        }
        await submitMessage(transcript, 'voice');
      } catch (err) {
        setErrorBanner(
          err instanceof Error
            ? err.message
            : 'Erro ao transcrever o áudio gravado.'
        );
      } finally {
        setIsTranscribing(false);
      }
      return;
    }

    if (!isAudioDictationSupported()) {
      setErrorBanner(
        'O ditado por microfone não é suportado ou foi bloqueado neste navegador. Pode escrever normalmente no campo de texto.'
      );
      return;
    }

    const recorder = new AudioDictationRecorder();
    try {
      await recorder.start();
      dictationRecorderRef.current = recorder;
      setIsRecordingDictation(true);
    } catch (err) {
      setErrorBanner(
        err instanceof Error
          ? err.message
          : 'Não foi possível aceder ao microfone. Pode continuar a escrever em modo de texto.'
      );
    }
  };

  const isLiveActive =
    liveState === 'connecting' ||
    liveState === 'listening' ||
    liveState === 'speaking';

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#071327] text-white">
      <div className="mx-auto flex h-full max-w-7xl flex-col lg:flex-row">
        {/* Desktop History Sidebar */}
        <aside
          aria-label="Histórico de conversas"
          className="hidden w-80 shrink-0 flex-col border-r border-white/10 bg-[#050D1D] lg:flex"
        >
          <div className="border-b border-white/10 p-4">
            <button
              type="button"
              onClick={handleNewConversation}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071327] transition-colors hover:bg-[#E5C14D]"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Nova conversa</span>
            </button>

            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Pesquisar histórico..."
                aria-label="Pesquisar no histórico de conversas"
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#0B1D3A] pl-9 pr-3 text-xs text-white placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            <p className="px-2 pb-1 text-xs font-medium text-slate-400">
              Histórico de conversas
            </p>
            {filteredSessions.length === 0 ? (
              <p className="px-2 py-4 text-xs text-slate-400">
                Nenhuma conversa corresponde à pesquisa.
              </p>
            ) : (
              filteredSessions.map((session) => {
                const isSelected = session.id === activeSession.id;
                return (
                  <div
                    key={session.id}
                    className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#D4AF37]/50 bg-[#0B1D3A] text-white'
                        : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (isLiveActive) void stopLiveConversation();
                        setActiveSessionId(session.id);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-sm font-medium">
                        {session.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                        {session.messages.length} mensagens · {session.updatedAt}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteSession(session.id)}
                      aria-label={`Remover conversa ${session.title}`}
                      className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-slate-400 opacity-80 transition-colors hover:bg-white/10 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Mobile History Drawer */}
        {mobileHistoryOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileHistoryOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-80 max-w-[85vw] flex-col border-r border-white/10 bg-[#050D1D]">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="font-display text-base font-semibold text-white">
                  Histórico de conversas
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileHistoryOpen(false)}
                  aria-label="Fechar histórico"
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="border-b border-white/10 p-4">
                <button
                  type="button"
                  onClick={handleNewConversation}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071327]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Nova conversa</span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                {sessions.map((session) => {
                  const isSelected = session.id === activeSession.id;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => {
                        if (isLiveActive) void stopLiveConversation();
                        setActiveSessionId(session.id);
                        setMobileHistoryOpen(false);
                      }}
                      className={`w-full rounded-xl border px-3.5 py-3 text-left transition-colors ${
                        isSelected
                          ? 'border-[#D4AF37]/50 bg-[#0B1D3A] text-white'
                          : 'border-transparent text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <p className="truncate text-sm font-medium">
                        {session.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                        {session.messages.length} mensagens · {session.updatedAt}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main PRO AI Workspace */}
        <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col bg-[#071327]">
          {/* Workspace Header Toolbar */}
          <div className="border-b border-white/10 bg-[#0B1D3A]/80 px-4 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileHistoryOpen(true)}
                  aria-label="Abrir histórico de conversas"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 lg:hidden"
                >
                  <History className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#071327]">
                  {!emblemError ? (
                    <img
                      src={proAiEmblemImg}
                      alt="Emblema PRO AI"
                      referrerPolicy="no-referrer"
                      onError={() => setEmblemError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#D4AF37]">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <h1 className="truncate font-display text-lg font-bold text-white">
                    PRO AI — Assistente de Vendas
                  </h1>
                  <p className="truncate text-xs text-slate-300">
                    Conversa inteligente por voz em tempo real e por texto
                  </p>
                </div>
              </div>

              {/* Communication Mode Toggle + Auto-Voice + Service Status */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  role="group"
                  aria-label="Alternar modo de comunicação"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-[#071327] p-1"
                >
                  <button
                    type="button"
                    onClick={() => void handleModeSwitch('voice')}
                    aria-pressed={communicationMode === 'voice'}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      communicationMode === 'voice'
                        ? 'bg-[#D4AF37] text-[#071327]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleModeSwitch('text')}
                    aria-pressed={communicationMode === 'text'}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      communicationMode === 'text'
                        ? 'bg-[#D4AF37] text-[#071327]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Texto</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (autoSpeakResponses) stopActiveAudio();
                    setAutoSpeakResponses((prev) => !prev);
                  }}
                  aria-pressed={autoSpeakResponses}
                  title="Ativar ou desativar a reprodução automática das respostas escritas em voz"
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    autoSpeakResponses
                      ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F3D56B]'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                  }`}
                >
                  {autoSpeakResponses ? (
                    <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {autoSpeakResponses ? 'Leitura automática' : 'Leitura manual'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowIntegrationPanel((prev) => !prev)}
                  aria-expanded={showIntegrationPanel}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
                >
                  <Settings2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Estado</span>
                </button>
              </div>
            </div>

            {showIntegrationPanel && (
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  capabilities.aiEngine,
                  capabilities.liveVoice,
                  capabilities.speechToText,
                  capabilities.textToSpeech,
                ].map((service) => (
                  <div
                    key={service.label}
                    className="rounded-xl border border-white/10 bg-[#071327] p-3.5"
                  >
                    <p
                      className={`flex items-center gap-2 text-xs font-semibold ${
                        service.configured ? 'text-[#F3D56B]' : 'text-amber-300'
                      }`}
                    >
                      {service.configured ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{service.label}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {service.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {backendStatus && !backendStatus.configured && (
              <div
                role="status"
                className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-400/40 bg-amber-950/60 px-4 py-3 text-xs leading-relaxed text-amber-100"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-amber-200">
                    Chave da API não configurada
                  </p>
                  <p className="mt-0.5 text-amber-100/90">
                    {API_KEY_MISSING_MESSAGE}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Conversation Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-5">
              {activeSession.messages.length === 0 && !isLiveActive ? (
                <div className="rounded-2xl border border-white/10 bg-[#0B1D3A]/60 p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-wide text-[#F3D56B]">
                    Nova Sessão PRO AI
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-white">
                    Pronto para conversar por voz ou texto
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Inicie uma conversa por voz em tempo real ou escolha uma
                    pergunta abaixo para começar a treinar as suas competências
                    de vendas.
                  </p>
                  <div className="mt-5 flex flex-col gap-2">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void submitMessage(prompt, 'text')}
                        className="min-h-[44px] rounded-xl border border-white/10 bg-[#071327] px-4 py-2.5 text-left text-sm text-slate-200 transition-colors hover:border-[#D4AF37]/50 hover:text-white"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {activeSession.messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    const isPlayingThis = playingAudioMsgId === msg.id;
                    const isLoadingThis = loadingAudioMsgId === msg.id;

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[90%] rounded-2xl px-4 py-3.5 sm:max-w-[82%] ${
                            isUser
                              ? 'bg-[#D4AF37] text-[#071327]'
                              : 'border border-white/15 bg-white text-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 text-[11px] font-medium opacity-80">
                            <span>{isUser ? 'Aluno' : 'PRO AI'}</span>
                            <span className="font-mono tabular-nums">
                              {msg.mode === 'voice' ? 'Voz' : 'Texto'} ·{' '}
                              {msg.timestamp}
                            </span>
                          </div>

                          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed">
                            {msg.content}
                          </p>

                          {!isUser && (
                            <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200 pt-2.5">
                              <button
                                type="button"
                                disabled={isLoadingThis}
                                onClick={() =>
                                  void playMessageAudio(msg.id, msg.content)
                                }
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#0B1D3A] transition-colors hover:bg-slate-100 disabled:opacity-60"
                              >
                                {isLoadingThis ? (
                                  <>
                                    <Loader2
                                      className="h-3.5 w-3.5 animate-spin"
                                      aria-hidden="true"
                                    />
                                    <span>A gerar voz...</span>
                                  </>
                                ) : isPlayingThis ? (
                                  <>
                                    <Square
                                      className="h-3.5 w-3.5 fill-current"
                                      aria-hidden="true"
                                    />
                                    <span>Parar reprodução</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>Ouvir resposta</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Loading indicator for text chat response */}
                  {isSending && (
                    <div className="flex items-start">
                      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white px-4 py-3 text-sm font-medium text-[#071327]">
                        <Loader2
                          className="h-4 w-4 animate-spin text-[#8A680C]"
                          aria-hidden="true"
                        />
                        <span>PRO AI está a preparar a resposta...</span>
                      </div>
                    </div>
                  )}

                  {/* Live real-time voice transcript previews */}
                  {liveInputPreview && (
                    <div className="flex flex-col items-end">
                      <div className="max-w-[90%] rounded-2xl border border-[#D4AF37]/60 bg-[#D4AF37]/20 px-4 py-3 text-white sm:max-w-[82%]">
                        <p className="text-[11px] font-medium text-[#F3D56B]">
                          Aluno · Em direto
                        </p>
                        <p className="mt-1 text-sm leading-relaxed">
                          {liveInputPreview}
                        </p>
                      </div>
                    </div>
                  )}

                  {liveOutputPreview && (
                    <div className="flex flex-col items-start">
                      <div className="max-w-[90%] rounded-2xl border border-white/20 bg-white/95 px-4 py-3 text-slate-900 sm:max-w-[82%]">
                        <p className="text-[11px] font-medium text-[#8A680C]">
                          PRO AI · A falar em direto
                        </p>
                        <p className="mt-1 text-sm leading-relaxed">
                          {liveOutputPreview}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Quick sample prompts strip when only intro message is present */}
              {activeSession.messages.length === 1 &&
                activeSession.messages[0].id === 'msg-intro' &&
                !isLiveActive && (
                  <div className="pt-2">
                    <p className="text-xs font-medium text-slate-400">
                      Sugestões para começar por texto ou experimente a conversa
                      por voz abaixo:
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {SUGGESTED_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void submitMessage(prompt, 'text')}
                          className="rounded-xl border border-white/10 bg-[#0B1D3A] p-3 text-left text-xs leading-relaxed text-slate-200 transition-colors hover:border-[#D4AF37]/50 hover:text-white"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Error Banner */}
          {errorBanner && (
            <div className="mx-auto w-full max-w-3xl px-4 pb-2 sm:px-6">
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-xl border border-red-400/40 bg-red-950/90 px-4 py-3 text-xs text-red-100"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{errorBanner}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setErrorBanner(null)}
                  aria-label="Fechar erro"
                  className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg text-red-200 hover:bg-white/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Composer & Live Voice Studio */}
          <div className="border-t border-white/10 bg-[#050D1D] px-4 py-4 sm:px-6">
            <div className="mx-auto max-w-3xl">
              {communicationMode === 'voice' && (
                <div className="mb-3 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/40 bg-[#0B1D3A] p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => void startLiveConversation()}
                      disabled={liveState === 'connecting'}
                      aria-label={
                        isLiveActive
                          ? 'Terminar conversa por voz'
                          : 'Iniciar conversa por voz'
                      }
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform active:scale-95 ${
                        isLiveActive
                          ? 'bg-red-600 text-white hover:bg-red-500'
                          : 'bg-[#D4AF37] text-[#071327] hover:bg-[#E5C14D]'
                      }`}
                    >
                      {liveState === 'connecting' ? (
                        <Loader2
                          className="h-5 w-5 animate-spin"
                          aria-hidden="true"
                        />
                      ) : isLiveActive ? (
                        <PhoneOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Mic className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        {liveState === 'connecting' &&
                          'A ligar à conversa por voz...'}
                        {liveState === 'listening' &&
                          (isLiveMuted
                            ? 'Microfone silenciado — toque para reativar'
                            : 'Conversa ativa — pode falar normalmente')}
                        {liveState === 'speaking' &&
                          'PRO AI está a falar consigo...'}
                        {(liveState === 'idle' || liveState === 'error') &&
                          'Conversa por voz em tempo real'}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {isLiveActive
                          ? 'Fale diretamente pelo microfone. A IA ouve e responde por voz em português.'
                          : 'Toque no botão ao lado para iniciar o diálogo direto por voz com o PRO AI.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    {isLiveActive ? (
                      <>
                        <button
                          type="button"
                          onClick={toggleLiveMute}
                          className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap sm:flex-none ${
                            isLiveMuted
                              ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                              : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                          }`}
                        >
                          {isLiveMuted ? (
                            <>
                              <MicOff
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                              <span>Reativar som</span>
                            </>
                          ) : (
                            <>
                              <Mic className="h-4 w-4" aria-hidden="true" />
                              <span>Silenciar</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void stopLiveConversation()}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-red-500 sm:flex-none"
                        >
                          <PhoneOff className="h-4 w-4" aria-hidden="true" />
                          <span>Terminar</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void startLiveConversation()}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#071327] whitespace-nowrap transition-colors hover:bg-[#E5C14D] sm:w-auto"
                      >
                        <Mic className="h-4 w-4" aria-hidden="true" />
                        <span>Iniciar conversa por voz</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="flex items-end gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleMicrophoneClick()}
                  disabled={isTranscribing || isSending}
                  aria-label={
                    communicationMode === 'voice'
                      ? isLiveActive
                        ? 'Terminar conversa por voz'
                        : 'Iniciar conversa por voz'
                      : isRecordingDictation
                        ? 'Parar gravação e enviar'
                        : 'Gravar mensagem de voz'
                  }
                  title={
                    communicationMode === 'voice'
                      ? 'Iniciar ou terminar conversa por voz em tempo real'
                      : isRecordingDictation
                        ? 'Clique para terminar e enviar a sua fala'
                        : 'Clique para falar e transcrever a sua pergunta'
                  }
                  className={`flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isRecordingDictation || (communicationMode === 'voice' && isLiveActive)
                      ? 'border-red-400 bg-red-600 text-white hover:bg-red-500'
                      : communicationMode === 'voice'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3D56B] hover:bg-[#D4AF37]/25'
                        : 'border-white/15 bg-[#0B1D3A] text-slate-200 hover:border-[#D4AF37]/50 hover:text-[#F3D56B]'
                  }`}
                >
                  {isTranscribing ? (
                    <Loader2
                      className="h-5 w-5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : isRecordingDictation ? (
                    <Square
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ) : (
                    <Mic className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>

                <div className="flex-1">
                  <label htmlFor="pro-ai-input" className="sr-only">
                    Escreva a sua pergunta de vendas
                  </label>
                  <textarea
                    id="pro-ai-input"
                    rows={1}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={
                      isRecordingDictation
                        ? 'A gravar áudio... Prima o botão vermelho para enviar.'
                        : isTranscribing
                          ? 'A transcrever a sua voz...'
                          : 'Escreva a sua pergunta sobre vendas ou fale pelo microfone...'
                    }
                    className="min-h-[48px] max-h-36 w-full resize-y rounded-xl border border-white/15 bg-[#0B1D3A] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputText.trim() || isSending || isTranscribing}
                  aria-label="Enviar mensagem"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#071327] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C14D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSending ? (
                    <Loader2
                      className="h-4 w-4 animate-spin shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">Enviar</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
