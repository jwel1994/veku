import { useEffect } from 'react';
import { Gift, X } from 'lucide-react';
import { PROMOTIONS, isExternalHttpUrl, isSafeHref, type AuthUrlConfig } from '../config/siteConfig';

interface PromotionsDrawerProps {
  open: boolean;
  authUrls: AuthUrlConfig;
  onClose: () => void;
}

export function PromotionsDrawer({ open, authUrls, onClose }: PromotionsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const safeSignup = isSafeHref(authUrls.signupUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promotions-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close promotions"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in-fast cursor-default"
      />

      <div className="relative z-10 w-full md:max-w-xl max-h-[86vh] bg-[#141618] border border-white/[0.1] rounded-t-2xl md:rounded-2xl flex flex-col overflow-hidden animate-sheet-up">
        <div className="px-5 py-4 flex items-center justify-between border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <Gift className="w-5 h-5 text-[#00A870]" aria-hidden="true" />
            <h2 id="promotions-title" className="font-display text-lg font-bold text-white">
              Promotions & Rewards
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#9BA2A8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-4 pb-safe">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className="rounded-xl overflow-hidden bg-[#1C1F22] border border-white/[0.08]"
            >
              {promo.imageSrc && (
                <div className="aspect-[934/360] w-full overflow-hidden">
                  <img
                    src={promo.imageSrc}
                    alt={promo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span className="text-[#00A870] font-semibold uppercase tracking-wide">
                    {promo.tag}
                  </span>
                  <span className="text-[#FCD32A] font-semibold">{promo.reward}</span>
                </div>
                <h3 className="font-display text-base font-bold text-white">{promo.title}</h3>
                <p className="mt-1 text-sm text-[#9BA2A8] leading-relaxed">{promo.description}</p>
                <a
                  href={safeSignup}
                  target={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? '_blank' : undefined}
                  rel={authUrls.openInNewTab || isExternalHttpUrl(safeSignup) ? 'noopener noreferrer' : undefined}
                  onClick={onClose}
                  className="mt-3.5 inline-flex items-center justify-center h-[38px] px-4 rounded-[6px] bg-[#009968] hover:bg-[#00AD76] text-xs font-semibold text-white transition-colors"
                >
                  Claim Offer
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
