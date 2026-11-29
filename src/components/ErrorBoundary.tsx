import { Component, ErrorInfo, ReactNode } from 'react';
import { FIREBASE_PROJECT_ID, FIRESTORE_DATABASE_ID } from '../firebase/config';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  isQuotaError: boolean;
  isDailyReadQuota: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
    isQuotaError: false,
    isDailyReadQuota: false,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const raw = error.message || 'An unexpected error occurred.';
    let parsedMessage = raw;

    try {
      const parsed = JSON.parse(raw) as { error?: string; operationType?: string; path?: string };
      if (parsed && typeof parsed.error === 'string') {
        parsedMessage = parsed.error;
      }
    } catch {
      // Plain error message
    }

    const lower = parsedMessage.toLowerCase();
    const isQuotaError =
      lower.includes('quota exceeded') || lower.includes('resource-exhausted');
    const isDailyReadQuota = parsedMessage.includes(
      "Free daily read units per project (free tier database)",
    );

    return {
      hasError: true,
      message: parsedMessage,
      isQuotaError,
      isDailyReadQuota,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({
      hasError: false,
      message: '',
      isQuotaError: false,
      isDailyReadQuota: false,
    });
  };

  public render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const upgradeUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] px-6 py-16 text-[#F4F4F5]">
        <div className="w-full max-w-lg rounded-[28px] border border-white/[0.12] bg-[#131317] p-8 shadow-2xl">
          <p className="font-mono text-xs font-medium text-[#FDB415]">Kreevia</p>
          <h1 className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-white">
            {this.state.isQuotaError
              ? 'Database daily quota reached'
              : 'Something went wrong'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {this.state.isQuotaError
              ? 'The Firestore free-tier daily quota has been reached. Your quota resets automatically tomorrow, or you can upgrade your Firebase plan.'
              : 'We encountered an unexpected error while loading this view. You can safely reset the interface below.'}
          </p>

          {this.state.isDailyReadQuota && (
            <a
              href={upgradeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center text-xs font-semibold text-[#FDB415] underline underline-offset-4 hover:text-[#FFD05C]"
            >
              Open Firestore database quota settings
            </a>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#FDB415] px-6 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
            >
              Reload View
            </button>
          </div>
        </div>
      </div>
    );
  }
}
