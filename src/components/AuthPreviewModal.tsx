import { useEffect } from 'react';
import { ExternalLink, Settings, X } from 'lucide-react';
import { isSafeHref } from '../config/siteConfig';

interface AuthPreviewModalProps {
  mode: 'login' | 'signup' | null;
  url: string;
  onClose: () => void;
  onConfigureUrls: () => void;
}

export function AuthPreviewModal({
  mode,
  url,
  onClose,
  onConfigureUrls,
}: AuthPreviewModalProps) {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const isLogin = mode === 'login';
  const safeUrl = isSafeHref(url);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-preview-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in-fast cursor-default"
      />

      <div className="relative z-10 w-full sm:max-w-md bg-[#16191C] border border-white/[0.1] rounded-t-2xl sm:rounded-2xl p-5 pb-safe sm:pb-5 animate-sheet-up">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00A870]">
              {isLogin ? 'Log In Link' : 'Sign Up Link'}
            </p>
            <h2
              id="auth-preview-title"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              {isLogin ? 'Continue to Log In' : 'Continue to Sign Up'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#9BA2A8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-[#9BA2A8] leading-relaxed">
          This button points to a configurable URL. Update it to your live authentication page or proceed directly.
        </p>

        <div className="mt-4 rounded-lg bg-[#0F1113] border border-white/[0.08] px-3.5 py-2.5">
          <div className="text-[11px] text-[#7A828A] mb-0.5">Configured URL</div>
          <code className="block text-sm text-white font-mono break-all">{safeUrl}</code>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onConfigureUrls();
            }}
            className="flex-1 h-[42px] inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#009968] hover:bg-[#00AD76] text-sm font-semibold text-white cursor-pointer"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            <span>Configure URL</span>
          </button>
          <a
            href={safeUrl}
            onClick={onClose}
            className="h-[42px] px-4 inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#4A4F55] hover:border-white/40 text-sm font-medium text-[#E2E6EA] whitespace-nowrap"
          >
            <span>Open link</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
