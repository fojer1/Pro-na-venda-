import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function formatBoundaryMessage(error: Error): string {
  const rawMessage = error?.message ?? '';
  try {
    const parsed = JSON.parse(rawMessage) as {
      error?: string;
      operationType?: string;
      path?: string | null;
    };
    if (parsed && typeof parsed.error === 'string' && parsed.operationType) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Sem permissões suficientes no Firestore para concluir esta operação. Verifique se a sua conta tem o e-mail verificado.';
      }
      return `Erro ao aceder aos dados (${parsed.operationType}): ${parsed.error}`;
    }
  } catch {
    // Not a JSON-serialized FirestoreErrorInfo payload
  }

  const lower = rawMessage.toLowerCase();
  if (
    lower.includes('dynamically imported module') ||
    lower.includes('loading chunk') ||
    lower.includes('importing a module script failed')
  ) {
    return 'Não foi possível carregar parte dos ficheiros da página (possível atualização recente ou falha de rede). Toque em "Recarregar aplicação" para continuar.';
  }

  return (
    rawMessage ||
    'Ocorreu um erro inesperado ao apresentar esta secção do PRO NA VENDA.'
  );
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      message: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: formatBoundaryMessage(error),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary capturou erro:', error, info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#071327] px-4 py-12 text-white">
          <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#0B1D3A] p-7 shadow-2xl">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15 text-red-300">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-white">
              Algo interrompeu o carregamento
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#071327] transition-colors hover:bg-[#E5C14D]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Recarregar aplicação</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
