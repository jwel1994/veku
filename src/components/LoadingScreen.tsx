import { useEffect, useState } from 'react';
import { BajiLogo } from './BajiLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 100 : 720;
    const doneDelay = prefersReduced ? 200 : 1020;

    const exitTimer = window.setTimeout(() => setExiting(true), exitDelay);
    const doneTimer = window.setTimeout(() => onComplete(), doneDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading baji"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121417] transition-[opacity,transform] duration-300 ease-out ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 animate-loader-rise">
        <div className="scale-125">
          <BajiLogo />
        </div>
        <div className="w-36 h-[3px] rounded-full bg-white/[0.1] overflow-hidden">
          <div className="h-full w-full bg-[#009968] animate-loader-bar" />
        </div>
      </div>
    </div>
  );
}
