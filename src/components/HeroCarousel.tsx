import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { HeroSlide } from '../config/siteConfig';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onSlideAction: (slide: HeroSlide) => void;
}

const THEME_CLASSES: Record<NonNullable<HeroSlide['theme']>, string> = {
  emerald: 'from-[#034D37] via-[#0B2B22] to-[#0E1113]',
  crimson: 'from-[#5A0E1C] via-[#260D12] to-[#101214]',
  gold: 'from-[#6B460B] via-[#2E1E09] to-[#101214]',
  violet: 'from-[#3B1760] via-[#1C0E2C] to-[#101214]',
};

export function HeroCarousel({ slides, onSlideAction }: HeroCarouselProps) {
  // Default to index 6 ('Refer A Friend' — 7th dot emerald active bar, matching the exact screenshot)
  const [activeIndex, setActiveIndex] = useState(6);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const activeSlide = slides[activeIndex];
  const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
  const nextIndex = (activeIndex + 1) % slides.length;

  return (
    <section
      aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full pt-2 sm:pt-3 overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] relative">
        {/* Mobile & Desktop peeking layout matching the screenshot */}
        <div className="flex items-stretch gap-2 sm:gap-3 lg:px-6 overflow-hidden">
          {/* Left peek banner strip (exact visual match to screenshot on mobile!) */}
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label={`View previous banner: ${slides[prevIndex].headline}`}
            className="block sm:hidden shrink-0 w-[34px] overflow-hidden rounded-r-[6px] bg-[#1A0D0A] cursor-pointer focus-visible:outline-none"
          >
            <img
              src="/assets/replica/hero_dragon_peek.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-right opacity-95"
            />
          </button>

          {/* Desktop left peek strip */}
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label={`Previous promotion: ${slides[prevIndex].headline}`}
            className="hidden lg:block shrink-0 w-[92px] overflow-hidden rounded-[8px] relative bg-[#1A0D0A] border border-white/[0.06] cursor-pointer group"
          >
            <img
              src="/assets/replica/hero_dragon_peek.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 transition-opacity"
            />
          </button>

          {/* Active main hero banner */}
          <div className="relative flex-1 min-w-0 pr-3 sm:px-5 lg:px-0">
            <div className="relative w-full aspect-[934/390] sm:aspect-[934/340] lg:aspect-[1000/320] rounded-[6px] sm:rounded-[10px] overflow-hidden bg-[#181A1D]">
              <button
                type="button"
                onClick={() => onSlideAction(activeSlide)}
                className="relative w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009968]"
                aria-label={`${activeSlide.badge}: ${activeSlide.headline} ${activeSlide.highlight}`}
              >
                {activeSlide.imageSrc ? (
                  <img
                    src={activeSlide.imageSrc}
                    alt={`${activeSlide.badge} — ${activeSlide.headline} ${activeSlide.highlight}`}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-r ${
                      THEME_CLASSES[activeSlide.theme || 'emerald']
                    } flex items-center justify-between px-6 sm:px-10 lg:px-14 relative overflow-hidden`}
                  >
                    <div className="relative z-10 max-w-lg">
                      <span className="inline-block bg-[#E62039] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-[3px] -skew-x-12 mb-2.5 sm:mb-3">
                        <span className="inline-block skew-x-12">{activeSlide.badge}</span>
                      </span>
                      <div className="font-display font-extrabold italic uppercase text-white leading-[0.98] text-2xl sm:text-4xl lg:text-5xl">
                        {activeSlide.headline}
                      </div>
                      <div className="font-display font-extrabold italic uppercase text-[#FCD32A] leading-[1.05] text-xl sm:text-3xl lg:text-4xl mt-0.5">
                        {activeSlide.highlight}
                      </div>
                      <div className="mt-2 sm:mt-3 inline-flex items-center text-xs sm:text-sm font-bold italic text-white uppercase tracking-wide">
                        {activeSlide.cta}
                      </div>
                    </div>

                    {/* Subtle geometric ambient glow */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[#00A870]/15 blur-3xl pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center w-36 h-36 lg:w-44 lg:h-44 rounded-full border border-white/10 bg-white/[0.04] mr-6 shrink-0"
                    >
                      <span className="font-display font-extrabold italic text-3xl lg:text-4xl text-[#FCD32A]/90">
                        bj
                      </span>
                    </div>
                  </div>
                )}
              </button>

              {/* Desktop prev/next arrow buttons */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(prevIndex);
                }}
                aria-label="Previous slide"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/15 absolute left-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(nextIndex);
                }}
                aria-label="Next slide"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/15 absolute right-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Pagination dots directly at bottom inside banner (exact screenshot match!) */}
              <div
                className="absolute bottom-2 sm:bottom-3 inset-x-0 flex items-center justify-center gap-1.5 sm:gap-2 z-10 px-4"
                role="tablist"
                aria-label="Banner slides"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${slide.badge}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-[7px] sm:h-[8px] rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                        isActive
                          ? 'w-[24px] sm:w-[28px] bg-[#00A870]'
                          : 'w-[8px] sm:w-[9px] bg-[#52565B]/80 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop right peek strip */}
          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label={`Next promotion: ${slides[nextIndex].headline}`}
            className={`hidden lg:flex shrink-0 w-[92px] overflow-hidden rounded-[8px] bg-gradient-to-b ${
              THEME_CLASSES[slides[nextIndex].theme || 'emerald']
            } border border-white/[0.06] cursor-pointer items-center justify-center opacity-80 hover:opacity-100 transition-opacity`}
          >
            <span className="font-display font-bold text-xs text-white/80 [writing-mode:vertical-rl] tracking-wider uppercase">
              {slides[nextIndex].badge}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
