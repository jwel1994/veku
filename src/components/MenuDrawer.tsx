import { useEffect, useState, type FormEvent } from 'react';
import { Check, ChevronRight, Heart, RotateCcw, Settings, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  DEFAULT_AUTH_URLS,
  isExternalHttpUrl,
  isSafeHref,
  type AuthUrlConfig,
  type CategoryId,
} from '../config/siteConfig';
import { BajiLogo } from './BajiLogo';

interface MenuDrawerProps {
  open: boolean;
  authUrls: AuthUrlConfig;
  favoritesCount: number;
  activeCategory: CategoryId;
  openSettingsInitially?: boolean;
  onClose: () => void;
  onSelectCategory: (id: CategoryId) => void;
  onOpenPromotions: () => void;
  onSaveAuthUrls: (next: AuthUrlConfig) => void;
  onResetAuthUrls: () => void;
}

export function MenuDrawer({
  open,
  authUrls,
  favoritesCount,
  activeCategory,
  openSettingsInitially = false,
  onClose,
  onSelectCategory,
  onOpenPromotions,
  onSaveAuthUrls,
  onResetAuthUrls,
}: MenuDrawerProps) {
  const [showUrlEditor, setShowUrlEditor] = useState(openSettingsInitially);
  const [loginInput, setLoginInput] = useState(authUrls.loginUrl);
  const [signupInput, setSignupInput] = useState(authUrls.signupUrl);
  const [openInNewTab, setOpenInNewTab] = useState(authUrls.openInNewTab);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setShowUrlEditor(openSettingsInitially);
  }, [openSettingsInitially, open]);

  useEffect(() => {
    setLoginInput(authUrls.loginUrl);
    setSignupInput(authUrls.signupUrl);
    setOpenInNewTab(authUrls.openInNewTab);
  }, [authUrls]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isValidUrl = (val: string) => {
    const trimmed = val.trim();
    return (
      trimmed.startsWith('/') ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('./') ||
      trimmed.startsWith('../') ||
      /^https?:\/\/\S+/i.test(trimmed)
    );
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(loginInput) || !isValidUrl(signupInput)) {
      setError('Enter a valid relative path (e.g. /login) or full http(s):// URL.');
      return;
    }
    setError('');
    onSaveAuthUrls({
      loginUrl: loginInput.trim(),
      signupUrl: signupInput.trim(),
      openInNewTab,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const safeLogin = isSafeHref(authUrls.loginUrl);
  const safeSignup = isSafeHref(authUrls.signupUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in-fast cursor-default"
      />

      <aside className="relative z-10 w-[86%] max-w-[340px] h-full bg-[#141618] border-r border-white/[0.08] flex flex-col animate-drawer-left">
        <div className="h-[58px] px-4 flex items-center justify-between border-b border-white/[0.08] shrink-0">
          <div className="flex items-center gap-2">
            <BajiLogo />
            <img
              src="/assets/replica/patriots_crest.png"
              alt="Patriots"
              className="h-[28px] w-auto object-contain"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#9BA2A8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 pb-safe">
          {/* Quick Auth CTAs */}
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={safeLogin}
              target={authUrls.openInNewTab || isExternalHttpUrl(safeLogin) ? '_blank' : undefined}
              rel={authUrls.openInNewTab || isExternalHttpUrl(safeLogin) ? 'noopener noreferrer' : undefined}
              className="h-[40px] inline-flex items-center justify-center rounded-[6px] border border-[#4A4F55] text-sm font-medium text-[#E2E6EA] hover:border-white/40 transition-colors"
            >
              Log In
            </a>
            <a
              href={safeSignup}
              target={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? '_blank' : undefined}
              rel={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? 'noopener noreferrer' : undefined}
              className="h-[40px] inline-flex items-center justify-center rounded-[6px] bg-[#009968] hover:bg-[#00AD76] text-sm font-semibold text-white transition-colors"
            >
              Sign Up
            </a>
          </div>

          {/* Favorites summary */}
          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#1C1F22] border border-white/[0.06] text-sm">
            <span className="inline-flex items-center gap-2 text-[#DCE1E6]">
              <Heart className="w-4 h-4 text-[#F42A41] fill-[#F42A41]/25" aria-hidden="true" />
              Saved Favorites
            </span>
            <span className="font-mono text-xs text-[#00A870] tabular-nums">{favoritesCount}</span>
          </div>

          {/* Categories list */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#7A828A] px-1 mb-2">
              Categories
            </div>
            <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(tab.id);
                      onClose();
                    }}
                    className={`w-full py-3 px-2 flex items-center justify-between text-sm transition-colors cursor-pointer ${
                      isActive ? 'text-[#00A870] font-semibold' : 'text-[#DCE1E6] hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPromotions();
                }}
                className="w-full py-3 px-2 flex items-center justify-between text-sm text-[#DCE1E6] hover:text-white transition-colors cursor-pointer"
              >
                <span>Promotions & Referral</span>
                <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Configurable Log In / Sign Up URLs */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowUrlEditor((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#1C1F22] hover:bg-[#23272B] text-sm font-medium text-[#E2E6EA] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#00A870]" aria-hidden="true" />
                Configure Auth URLs
              </span>
              <ChevronRight
                className={`w-4 h-4 transition-transform ${showUrlEditor ? 'rotate-90' : ''}`}
                aria-hidden="true"
              />
            </button>

            {showUrlEditor && (
              <form onSubmit={handleSave} className="mt-3 space-y-3 px-1" noValidate>
                <div>
                  <label htmlFor="menu-login-url" className="block text-xs text-[#9BA2A8] mb-1">
                    Log In URL
                  </label>
                  <input
                    id="menu-login-url"
                    type="text"
                    value={loginInput}
                    onChange={(e) => {
                      setLoginInput(e.target.value);
                      setError('');
                    }}
                    placeholder={DEFAULT_AUTH_URLS.loginUrl}
                    className="w-full h-[38px] rounded-[6px] bg-[#0F1113] border border-white/[0.12] px-3 text-xs font-mono text-white focus:outline-none focus:border-[#009968]"
                  />
                </div>
                <div>
                  <label htmlFor="menu-signup-url" className="block text-xs text-[#9BA2A8] mb-1">
                    Sign Up URL
                  </label>
                  <input
                    id="menu-signup-url"
                    type="text"
                    value={signupInput}
                    onChange={(e) => {
                      setSignupInput(e.target.value);
                      setError('');
                    }}
                    placeholder={DEFAULT_AUTH_URLS.signupUrl}
                    className="w-full h-[38px] rounded-[6px] bg-[#0F1113] border border-white/[0.12] px-3 text-xs font-mono text-white focus:outline-none focus:border-[#009968]"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-[#B8C0C6] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={openInNewTab}
                    onChange={(e) => setOpenInNewTab(e.target.checked)}
                    className="accent-[#009968]"
                  />
                  Open in new tab
                </label>
                {error && <p className="text-xs text-[#F87171]">{error}</p>}
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 h-[36px] inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#009968] hover:bg-[#00AD76] text-xs font-semibold text-white cursor-pointer"
                  >
                    {savedNotice ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Saved
                      </>
                    ) : (
                      'Save URLs'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAuthUrls();
                      setSavedNotice(true);
                      window.setTimeout(() => setSavedNotice(false), 1800);
                    }}
                    className="h-[36px] px-3 inline-flex items-center justify-center gap-1 rounded-[6px] border border-white/[0.14] text-xs text-[#B8C0C6] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
