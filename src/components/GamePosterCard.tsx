import {
  Flame,
  Gamepad2,
  Gem,
  Heart,
  Plane,
  Spade,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import type { GameItem } from '../config/siteConfig';

interface GamePosterCardProps {
  game: GameItem;
  isFavorite: boolean;
  onOpen: (game: GameItem) => void;
  onToggleFavorite: (id: string) => void;
}

function PosterSymbol({
  symbol,
  accent,
}: {
  symbol: NonNullable<GameItem['posterTheme']>['symbol'];
  accent: string;
}) {
  const cls = 'w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]';
  switch (symbol) {
    case 'plane':
      return <Plane className={cls} style={{ color: accent }} strokeWidth={2.2} />;
    case 'cards':
      return <Spade className={cls} style={{ color: accent }} strokeWidth={2.2} />;
    case 'bolt':
      return <Zap className={cls} style={{ color: accent }} strokeWidth={2.2} />;
    case 'cricket':
      return <Trophy className={cls} style={{ color: accent }} strokeWidth={2} />;
    case 'roulette':
      return <Target className={cls} style={{ color: accent }} strokeWidth={2} />;
    case 'dice':
      return <Gamepad2 className={cls} style={{ color: accent }} strokeWidth={2} />;
    case 'fish':
      return <Sparkles className={cls} style={{ color: accent }} strokeWidth={2} />;
    case 'tiger':
      return <Flame className={cls} style={{ color: accent }} strokeWidth={2.2} />;
    case 'wheel':
      return <Gem className={cls} style={{ color: accent }} strokeWidth={2} />;
    default:
      return <Spade className={cls} style={{ color: accent }} strokeWidth={2} />;
  }
}

export function GamePosterCard({
  game,
  isFavorite,
  onOpen,
  onToggleFavorite,
}: GamePosterCardProps) {
  return (
    <article className="group relative aspect-[3/4] rounded-[6px] sm:rounded-[8px] overflow-hidden bg-[#1B1E21] ring-1 ring-white/[0.06] hover:ring-[#009968]/70 transition-[box-shadow,transform] duration-200">
      <button
        type="button"
        onClick={() => onOpen(game)}
        className="relative w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00AD76]"
        aria-label={`Open ${game.title} by ${game.provider}`}
      >
        {game.imageSrc ? (
          <img
            src={game.imageSrc}
            alt={`${game.title} — ${game.provider}`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className={`relative w-full h-full bg-gradient-to-b ${
              game.posterTheme?.bg || 'from-[#1F2429] to-[#0D1013]'
            } flex flex-col items-center justify-between p-3 sm:p-4 text-center overflow-hidden`}
          >
            {/* Corner bj watermark matching real game tiles */}
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                {game.tag || ''}
              </span>
              <span className="font-display font-extrabold text-[13px] tracking-[-0.04em] text-white/95 drop-shadow">
                bj
              </span>
            </div>

            {/* Central emblem */}
            <div className="relative flex items-center justify-center my-auto">
              <div
                aria-hidden="true"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full blur-xl opacity-35 absolute"
                style={{ backgroundColor: game.posterTheme?.accent || '#00A870' }}
              />
              {game.posterTheme && (
                <PosterSymbol
                  symbol={game.posterTheme.symbol}
                  accent={game.posterTheme.accent}
                />
              )}
            </div>

            {/* Title & Provider lockup */}
            <div className="w-full">
              <div
                className="font-display font-extrabold uppercase tracking-tight leading-[1.05] text-[13px] sm:text-[15px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)] line-clamp-2"
                style={{ color: game.posterTheme?.titleColor || '#FFFFFF' }}
              >
                {game.title}
              </div>
              <div className="mt-1 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.09em] text-white/70">
                {game.provider}
              </div>
            </div>
          </div>
        )}
      </button>

      {/* Subtle favorite toggle visible on hover or when saved */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(game.id);
        }}
        aria-label={isFavorite ? `Remove ${game.title} from favorites` : `Save ${game.title} to favorites`}
        aria-pressed={isFavorite}
        className={`absolute top-1.5 left-1.5 z-10 w-7 h-7 rounded-full inline-flex items-center justify-center backdrop-blur-md transition-opacity duration-150 cursor-pointer ${
          isFavorite
            ? 'opacity-100 bg-black/70 text-[#F42A41]'
            : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100 bg-black/55 text-white/85 hover:text-white'
        }`}
      >
        <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
      </button>
    </article>
  );
}
