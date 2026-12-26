import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  CATEGORY_TABS,
  DEFAULT_AUTH_URLS,
  GAMES_CATALOG,
  HERO_SLIDES,
  isExternalHttpUrl,
  type AuthUrlConfig,
  type CategoryId,
  type GameItem,
  type HeroSlide,
} from './config/siteConfig';
import { AnnouncementTicker } from './components/AnnouncementTicker';
import { AuthPreviewModal } from './components/AuthPreviewModal';
import { BjMonogram } from './components/BajiLogo';
import { BottomNav, type BottomNavKey } from './components/BottomNav';
import { CategoryTabs } from './components/CategoryTabs';
import { GameModal } from './components/GameModal';
import { GamePosterCard } from './components/GamePosterCard';
import { HeroCarousel } from './components/HeroCarousel';
import { LoadingScreen } from './components/LoadingScreen';
import { MenuDrawer } from './components/MenuDrawer';
import { PromotionsDrawer } from './components/PromotionsDrawer';
import { TopBar } from './components/TopBar';

const STORAGE_AUTH_KEY = 'baji_auth_urls_v1';
const STORAGE_FAVS_KEY = 'baji_favorites_v1';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('popular');
  const [activeLocale, setActiveLocale] = useState('en');
  const [activeBottomNav, setActiveBottomNav] = useState<BottomNavKey>('menu');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSettingsInMenu, setOpenSettingsInMenu] = useState(false);
  const [promotionsOpen, setPromotionsOpen] = useState(false);
  const [quickFabOpen, setQuickFabOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);
  const [authPreview, setAuthPreview] = useState<{ mode: 'login' | 'signup'; url: string } | null>(
    null
  );

  const [authUrls, setAuthUrls] = useState<AuthUrlConfig>(() =>
    readStored<AuthUrlConfig>(STORAGE_AUTH_KEY, DEFAULT_AUTH_URLS)
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStored<string[]>(STORAGE_FAVS_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(authUrls));
    } catch {
      // Ignore storage quota errors
    }
  }, [authUrls]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleGames = useMemo(() => {
    if (activeCategory === 'popular') {
      return GAMES_CATALOG.filter((g) => g.categories.includes('popular'));
    }
    return GAMES_CATALOG.filter((g) => g.categories.includes(activeCategory));
  }, [activeCategory]);

  const handleBottomNavSelect = (key: BottomNavKey) => {
    setActiveBottomNav(key);
    setQuickFabOpen(false);
    if (key === 'menu') {
      setOpenSettingsInMenu(false);
      setMenuOpen(true);
    } else if (key === 'casino') {
      setActiveCategory('casino');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (key === 'slots') {
      setActiveCategory('slots');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (key === 'promotions') {
      setPromotionsOpen(true);
    }
  };

  const handleSlideAction = (slide: HeroSlide) => {
    if (slide.id === 'slide-7') {
      setPromotionsOpen(true);
    } else if (slide.id === 'slide-3') {
      setActiveCategory('sports');
    } else if (slide.id === 'slide-6') {
      setActiveCategory('crash');
    } else if (slide.id === 'slide-8') {
      setActiveCategory('casino');
    } else {
      setPromotionsOpen(true);
    }
  };

  const handleAuthClick = (
    mode: 'login' | 'signup',
    url: string,
    e: MouseEvent<HTMLAnchorElement>
  ) => {
    if (!isExternalHttpUrl(url)) {
      e.preventDefault();
      setAuthPreview({ mode, url });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#121417] text-[#F2F4F6] flex flex-col">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <TopBar
        authUrls={authUrls}
        activeLocale={activeLocale}
        onSelectLocale={setActiveLocale}
        onNavigateHome={() => {
          setActiveCategory('popular');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onAuthClick={handleAuthClick}
      />

      <main className="flex-1 pb-[88px] md:pb-[96px]">
        {/* Hero peeking carousel */}
        <HeroCarousel slides={HERO_SLIDES} onSlideAction={handleSlideAction} />

        {/* Live scrolling marquee announcement bar */}
        <AnnouncementTicker />

        {/* Category tabs with protruding 3D icons */}
        <CategoryTabs
          tabs={CATEGORY_TABS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Responsive game poster grid (3 columns mobile matching screenshot, 4 tablet, 6 desktop) */}
        <section
          aria-label={`${activeCategory} games`}
          className="mx-auto max-w-[1280px] px-3 sm:px-5 lg:px-6 pt-1"
        >
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
            {visibleGames.map((game) => (
              <GamePosterCard
                key={game.id}
                game={game}
                isFavorite={favoriteIds.includes(game.id)}
                onOpen={setSelectedGame}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>

        {/* Quiet footer info for desktop depth */}
        <footer className="mx-auto max-w-[1280px] px-3 sm:px-5 lg:px-6 mt-10 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7D858E]">
          <span>© 2026 baji · Responsible Entertainment</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPromotionsOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Promotions
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenSettingsInMenu(true);
                setMenuOpen(true);
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Auth URL Settings
            </button>
          </div>
        </footer>
      </main>

      {/* Floating circular black 'bj' quick action button (exact screenshot placement!) */}
      <div className="fixed right-3 sm:right-5 bottom-[72px] z-30 flex flex-col items-end gap-2">
        {quickFabOpen && (
          <div className="rounded-xl bg-[#181B1E] border border-white/[0.12] shadow-2xl p-1.5 w-48 animate-sheet-up">
            <button
              type="button"
              onClick={() => {
                setQuickFabOpen(false);
                setPromotionsOpen(true);
              }}
              className="w-full px-3 py-2 text-left text-sm text-[#E2E6EA] hover:bg-white/[0.06] rounded-lg cursor-pointer"
            >
              Refer a Friend
            </button>
            <button
              type="button"
              onClick={() => {
                setQuickFabOpen(false);
                setOpenSettingsInMenu(true);
                setMenuOpen(true);
              }}
              className="w-full px-3 py-2 text-left text-sm text-[#E2E6EA] hover:bg-white/[0.06] rounded-lg cursor-pointer"
            >
              Configure Auth URLs
            </button>
            <button
              type="button"
              onClick={() => {
                setQuickFabOpen(false);
                setActiveCategory('popular');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full px-3 py-2 text-left text-sm text-[#00A870] font-medium hover:bg-white/[0.06] rounded-lg cursor-pointer"
            >
              Back to Top
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setQuickFabOpen((v) => !v)}
          aria-expanded={quickFabOpen}
          aria-label="Quick actions"
          className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full bg-black ring-1 ring-white/[0.12] shadow-[0_6px_20px_rgba(0,0,0,0.6)] flex items-center justify-center hover:scale-[1.05] active:scale-[0.96] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A870]"
        >
          <BjMonogram className="w-[30px] h-[30px] sm:w-[32px] sm:h-[32px]" />
        </button>
      </div>

      {/* Fixed 4-tab bottom navigation bar */}
      <BottomNav activeNav={activeBottomNav} onSelect={handleBottomNavSelect} />

      <MenuDrawer
        open={menuOpen}
        authUrls={authUrls}
        favoritesCount={favoriteIds.length}
        activeCategory={activeCategory}
        openSettingsInitially={openSettingsInMenu}
        onClose={() => setMenuOpen(false)}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPromotions={() => setPromotionsOpen(true)}
        onSaveAuthUrls={setAuthUrls}
        onResetAuthUrls={() => setAuthUrls(DEFAULT_AUTH_URLS)}
      />

      <GameModal
        game={selectedGame}
        isFavorite={selectedGame ? favoriteIds.includes(selectedGame.id) : false}
        authUrls={authUrls}
        onClose={() => setSelectedGame(null)}
        onToggleFavorite={toggleFavorite}
      />

      <PromotionsDrawer
        open={promotionsOpen}
        authUrls={authUrls}
        onClose={() => setPromotionsOpen(false)}
      />

      <AuthPreviewModal
        mode={authPreview?.mode ?? null}
        url={authPreview?.url ?? ''}
        onClose={() => setAuthPreview(null)}
        onConfigureUrls={() => {
          setOpenSettingsInMenu(true);
          setMenuOpen(true);
        }}
      />
    </div>
  );
}
