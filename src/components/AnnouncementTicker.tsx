import { Volume2 } from 'lucide-react';
import { MARQUEE_TEXT } from '../config/siteConfig';

export function AnnouncementTicker() {
  return (
    <div className="mx-auto max-w-[1280px] px-3 sm:px-5 lg:px-6 mt-2.5 sm:mt-3">
      <div className="flex items-center gap-2.5 sm:gap-3 h-[34px] sm:h-[38px] overflow-hidden">
        <span
          className="inline-flex items-center justify-center shrink-0 text-[#00A870]"
          aria-hidden="true"
        >
          <Volume2 className="w-[18px] h-[18px] sm:w-5 sm:h-5 stroke-[2.2]" />
        </span>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="animate-marquee items-center text-[13.5px] sm:text-[14.5px] text-[#DCE1E6] font-normal tracking-[0.005em] whitespace-nowrap">
            <span className="pr-14">{MARQUEE_TEXT}</span>
            <span className="pr-14" aria-hidden="true">
              {MARQUEE_TEXT}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
