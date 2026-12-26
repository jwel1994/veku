import { useEffect } from 'react';
import { Heart, Play, X } from 'lucide-react';
import { isExternalHttpUrl, isSafeHref, type AuthUrlConfig, type GameItem } from '../config/siteConfig';

interface GameModalProps {
  game: GameItem | null;
  isFavorite: boolean;
  authUrls: AuthUrlConfig;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

export function GameModal({
  game,
  isFavorite,
  authUrls,
  onClose,
  onToggleFavorite,
}: GameModalProps) {
  useEffect(() => {
    if (!game) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  const safeSignup = isSafeHref(authUrls.signupUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close game dialog"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in-fast cursor-default"
      />

      <div className="relative z-10 w-full sm:max-w-md bg-[#16191C] border border-white/[0.1] rounded-t-2xl sm:rounded-2xl overflow-hidden animate-sheet-up pb-safe sm:pb-0">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/65 border border-white/15 inline-flex items-center justify-center text-white hover:bg-black/85 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex gap-4 p-5 items-center">
          <div className="w-[96px] shrink-0 aspect-[3/4] rounded-[8px] overflow-hidden bg-[#1F2225] ring-1 ring-white/10">
            {game.imageSrc ? (
              <img
                src={game.imageSrc}
                alt={game.title}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-b ${
                  game.posterTheme?.bg || 'from-[#0B3B2E] to-[#0E1113]'
                } flex flex-col items-center justify-center p-2 text-center`}
              >
                <span className="font-display font-extrabold uppercase text-xs text-white leading-tight">
                  {game.title}
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 pr-6">
            <div className="text-xs font-medium text-[#00A870] uppercase tracking-wider">
              {game.provider}
            </div>
            <h2
              id="game-modal-title"
              className="mt-1 font-display text-xl font-bold text-white leading-snug"
            >
              {game.title}
            </h2>
            <div className="mt-2 flex items-center gap-2 text-xs text-[#9BA2A8]">
              <span>RTP {game.rtp}</span>
              {game.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FCD32A] font-medium">{game.tag}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 pb-5 flex items-center gap-2.5">
          <a
            href={safeSignup}
            target={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? '_blank' : undefined}
            rel={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? 'noopener noreferrer' : undefined}
            onClick={onClose}
            className="flex-1 h-[44px] inline-flex items-center justify-center gap-2 rounded-[7px] bg-[#009968] hover:bg-[#00AD76] text-sm font-semibold text-white transition-colors"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Play Now</span>
          </a>

          <button
            type="button"
            onClick={() => onToggleFavorite(game.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={isFavorite}
            className={`w-[44px] h-[44px] inline-flex items-center justify-center rounded-[7px] border transition-colors cursor-pointer ${
              isFavorite
                ? 'border-[#F42A41]/60 bg-[#F42A41]/12 text-[#F42A41]'
                : 'border-white/[0.14] text-[#DCE1E6] hover:border-white/30'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
