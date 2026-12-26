import type { CategoryId, CategoryTab } from '../config/siteConfig';

interface CategoryTabsProps {
  tabs: CategoryTab[];
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

function ExtraCategoryIcon({ type }: { type: 'fishing' | 'table' | 'crash' }) {
  if (type === 'crash') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id="crashBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF5F6D" />
            <stop offset="100%" stopColor="#C71D34" />
          </linearGradient>
          <linearGradient id="crashFlame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE169" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <path d="M11 33c1.5-5 5-7 7-5 2 2 0 5.5-5 7z" fill="url(#crashFlame)" />
        <path d="M29 10c7 2 10 8 9 15L23 36c-6 1-11-4-10-10L29 10z" fill="url(#crashBody)" />
        <circle cx="29" cy="19" r="3.5" fill="#FDE68A" />
        <path d="M16 25l-6-1 3 6zM23 36l1 6-6-3z" fill="#EAB308" />
      </svg>
    );
  }
  if (type === 'table') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id="chipGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="chipGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="17" fill="url(#chipGreen)" stroke="url(#chipGold)" strokeWidth="3.5" strokeDasharray="6 4" />
        <circle cx="24" cy="24" r="10.5" fill="#064E3B" stroke="#FDE047" strokeWidth="1.5" />
        <text x="24" y="28" textAnchor="middle" fill="#FDE047" fontSize="11" fontWeight="800" fontFamily="Outfit, sans-serif">
          A
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]" aria-hidden="true">
      <defs>
        <linearGradient id="fishGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <path d="M8 24c5-9 17-12 27-6l7-6v24l-7-6c-10 6-22 3-27-6z" fill="url(#fishGrad)" />
      <circle cx="17" cy="22" r="2.4" fill="#0B0F12" />
      <circle cx="17.8" cy="21.3" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

export function CategoryTabs({
  tabs,
  activeCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <section aria-label="Game categories" className="mx-auto max-w-[1280px] mt-1">
      <div className="flex items-end gap-2.5 sm:gap-3 lg:grid lg:grid-cols-7 overflow-x-auto no-scrollbar px-3 sm:px-5 lg:px-6 pt-7 pb-3">
        {tabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectCategory(tab.id)}
              aria-pressed={isActive}
              className={`relative shrink-0 w-[94px] sm:w-[116px] lg:w-full h-[64px] sm:h-[70px] rounded-[7px] flex flex-col items-center justify-end pb-2 sm:pb-2.5 transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AD76] ${
                isActive
                  ? 'bg-[#008B5E] text-white h-[70px] sm:h-[76px] shadow-[0_6px_18px_rgba(0,139,94,0.28)]'
                  : 'bg-[#222528] text-[#9BA2A8] hover:bg-[#2A2E32] hover:text-white'
              }`}
            >
              {/* Protruding 3D icon floating cleanly above the card top edge */}
              <span
                className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none transition-transform duration-200 ${
                  isActive
                    ? '-top-[22px] sm:-top-[24px] scale-[1.06]'
                    : '-top-[24px] sm:-top-[26px]'
                }`}
              >
                {tab.iconSrc ? (
                  <img
                    src={tab.iconSrc}
                    alt=""
                    aria-hidden="true"
                    className={`${
                      tab.id === 'popular'
                        ? 'h-[48px] sm:h-[52px] w-auto'
                        : 'h-[44px] sm:h-[48px] w-auto'
                    } object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]`}
                  />
                ) : (
                  tab.svgType && <ExtraCategoryIcon type={tab.svgType} />
                )}
              </span>

              <span className="text-[13.5px] sm:text-[14.5px] font-semibold tracking-tight leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
