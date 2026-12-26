export type BottomNavKey = 'menu' | 'casino' | 'slots' | 'promotions';

interface BottomNavProps {
  activeNav: BottomNavKey;
  onSelect: (key: BottomNavKey) => void;
}

export function BottomNav({ activeNav, onSelect }: BottomNavProps) {
  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#141618]/98 backdrop-blur-md border-t border-white/[0.08] pb-safe"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-4 h-[62px]">
        {/* Menu */}
        <button
          type="button"
          onClick={() => onSelect('menu')}
          aria-current={activeNav === 'menu' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#009968] ${
            activeNav === 'menu' ? 'text-white' : 'text-[#8E959C] hover:text-white'
          }`}
        >
          <span className="flex flex-col gap-[4.5px] w-[22px]" aria-hidden="true">
            <span className="block h-[3px] w-full rounded-full bg-gradient-to-r from-[#2EE09A] to-[#009968]" />
            <span className="block h-[3px] w-full rounded-full bg-gradient-to-r from-[#2EE09A] to-[#009968]" />
            <span className="block h-[3px] w-full rounded-full bg-gradient-to-r from-[#2EE09A] to-[#009968]" />
          </span>
          <span className="text-[12px] font-medium leading-none mt-0.5">Menu</span>
        </button>

        {/* Casino */}
        <button
          type="button"
          onClick={() => onSelect('casino')}
          aria-current={activeNav === 'casino' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#009968] ${
            activeNav === 'casino' ? 'text-white' : 'text-[#8E959C] hover:text-white'
          }`}
        >
          <img
            src="/assets/replica/icon_casino.png"
            alt=""
            aria-hidden="true"
            className={`w-[24px] h-[24px] object-contain transition-transform ${
              activeNav === 'casino' ? 'scale-110' : ''
            }`}
          />
          <span className="text-[12px] font-medium leading-none mt-0.5">Casino</span>
        </button>

        {/* Slots */}
        <button
          type="button"
          onClick={() => onSelect('slots')}
          aria-current={activeNav === 'slots' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#009968] ${
            activeNav === 'slots' ? 'text-white' : 'text-[#8E959C] hover:text-white'
          }`}
        >
          <img
            src="/assets/replica/icon_slots.png"
            alt=""
            aria-hidden="true"
            className={`w-[24px] h-[24px] object-contain transition-transform ${
              activeNav === 'slots' ? 'scale-110' : ''
            }`}
          />
          <span className="text-[12px] font-medium leading-none mt-0.5">Slots</span>
        </button>

        {/* Promotions */}
        <button
          type="button"
          onClick={() => onSelect('promotions')}
          aria-current={activeNav === 'promotions' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#009968] ${
            activeNav === 'promotions' ? 'text-white' : 'text-[#8E959C] hover:text-white'
          }`}
        >
          <img
            src="/assets/replica/icon_gift.png"
            alt=""
            aria-hidden="true"
            className={`w-[24px] h-[24px] object-contain transition-transform ${
              activeNav === 'promotions' ? 'scale-110' : ''
            }`}
          />
          <span className="text-[12px] font-medium leading-none mt-0.5">Promotions</span>
        </button>
      </div>
    </nav>
  );
}
