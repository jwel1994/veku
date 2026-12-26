import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Check } from 'lucide-react';
import {
  LOCALES,
  isExternalHttpUrl,
  isSafeHref,
  type AuthUrlConfig,
} from '../config/siteConfig';
import { BajiLogo } from './BajiLogo';

interface TopBarProps {
  authUrls: AuthUrlConfig;
  activeLocale: string;
  onSelectLocale: (code: string) => void;
  onNavigateHome: () => void;
  onAuthClick: (mode: 'login' | 'signup', url: string, e: MouseEvent<HTMLAnchorElement>) => void;
}

export function TopBar({
  authUrls,
  activeLocale,
  onSelectLocale,
  onNavigateHome,
  onAuthClick,
}: TopBarProps) {
  const [localeOpen, setLocaleOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!localeOpen) return;
    const handleClickOutside = (e: globalThis.MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [localeOpen]);

  const safeLogin = isSafeHref(authUrls.loginUrl);
  const safeSignup = isSafeHref(authUrls.signupUrl);
  const loginNewTab = authUrls.openInNewTab || isExternalHttpUrl(safeLogin);
  const signupNewTab = authUrls.openInNewTab || isExternalHttpUrl(safeSignup);

  return (
    <header className="sticky top-0 z-40 h-[56px] md:h-[62px] w-full bg-[#141618] border-b border-white/[0.06]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5 lg:px-6">
        {/* Left: baji wordmark + Patriots sponsor crest */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009968] rounded-md"
          aria-label="baji home"
        >
          <BajiLogo />
          <img
            src="/assets/replica/patriots_crest.png"
            alt="St Kitts and Nevis Patriots crest"
            className="h-[31px] sm:h-[34px] w-auto object-contain shrink-0"
          />
        </a>

        {/* Right: Log In + Sign Up + circular flag icon */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href={safeLogin}
            target={loginNewTab ? '_blank' : undefined}
            rel={loginNewTab ? 'noopener noreferrer' : undefined}
            onClick={(e) => onAuthClick('login', safeLogin, e)}
            className="inline-flex items-center justify-center h-[36px] sm:h-[38px] min-w-[78px] sm:min-w-[100px] px-3.5 sm:px-5 text-[13px] sm:text-[14px] font-medium text-[#B8C0C6] hover:text-white bg-transparent border border-[#4A4F55] hover:border-[#6A717A] rounded-[5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009968]"
          >
            Log In
          </a>

          <a
            href={safeSignup}
            target={signupNewTab ? '_blank' : undefined}
            rel={signupNewTab ? 'noopener noreferrer' : undefined}
            onClick={(e) => onAuthClick('signup', safeSignup, e)}
            className="inline-flex items-center justify-center h-[36px] sm:h-[38px] min-w-[82px] sm:min-w-[104px] px-3.5 sm:px-5 text-[13px] sm:text-[14px] font-semibold text-white bg-[#009968] hover:bg-[#00AD76] active:scale-[0.98] rounded-[5px] transition-[background-color,transform] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Sign Up
          </a>

          {/* Circular Bangladesh flag / locale selector */}
          <div className="relative ml-0.5 sm:ml-1 shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => setLocaleOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={localeOpen}
              aria-label="Select language and currency"
              className="relative flex items-center justify-center w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] rounded-full bg-[#006A4E] overflow-hidden ring-1 ring-white/10 hover:ring-white/30 transition-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009968]"
            >
              <span
                aria-hidden="true"
                className="w-[14px] h-[14px] rounded-full bg-[#F42A41] -translate-x-[2px]"
              />
            </button>

            {localeOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-44 rounded-lg bg-[#1C1F22] border border-white/[0.1] shadow-xl py-1 z-50 animate-fade-in-fast"
              >
                {LOCALES.map((loc) => {
                  const isActive = activeLocale === loc.code;
                  return (
                    <button
                      key={loc.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelectLocale(loc.code);
                        setLocaleOpen(false);
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm text-[#E2E6EA] hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <span>
                        {loc.label} <span className="text-xs text-[#8D969E]">({loc.currency})</span>
                      </span>
                      {isActive && <Check className="w-3.5 h-3.5 text-[#00A870]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
