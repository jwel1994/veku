interface BajiLogoProps {
  className?: string;
}

/**
 * Crisp geometric SVG recreation of the baji header wordmark so it renders
 * identically across all devices without relying on special Unicode glyphs.
 */
export function BajiLogo({ className = 'h-[26px]' }: BajiLogoProps) {
  return (
    <svg
      viewBox="0 0 73 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} w-auto select-none shrink-0`}
      role="img"
      aria-label="baji"
    >
      {/* b */}
      <path
        d="M5 4.5H10.2V14.4C11.6 12.6 13.7 11.6 16.2 11.6C21.1 11.6 24.7 15.3 24.7 20.6C24.7 25.9 21.1 29.6 16.2 29.6C13.6 29.6 11.5 28.6 10.2 26.8V29.1H5V4.5ZM14.9 25.2C17.6 25.2 19.5 23.3 19.5 20.6C19.5 17.9 17.6 16 14.9 16C12.2 16 10.2 17.9 10.2 20.6C10.2 23.3 12.2 25.2 14.9 25.2Z"
        fill="#FFFFFF"
      />
      {/* a */}
      <path
        d="M46.5 12.1V29.1H41.3V26.7C39.9 28.6 37.8 29.6 35.3 29.6C30.4 29.6 26.9 25.9 26.9 20.6C26.9 15.3 30.4 11.6 35.3 11.6C37.8 11.6 39.9 12.6 41.3 14.4V12.1H46.5ZM36.7 25.2C39.4 25.2 41.3 23.3 41.3 20.6C41.3 17.9 39.4 16 36.7 16C34 16 32.1 17.9 32.1 20.6C32.1 23.3 34 25.2 36.7 25.2Z"
        fill="#FFFFFF"
      />
      {/* j stem + crimson hook */}
      <path
        d="M57.6 12.1V26.2C57.6 30.1 55.6 32.7 51.4 33.4L50.4 29.3C52.1 28.8 52.6 27.9 52.6 26.2V12.1H57.6Z"
        fill="#F42A41"
      />
      <rect x="52.6" y="12.1" width="5" height="10.2" fill="#FFFFFF" />
      <circle cx="55.1" cy="6.6" r="2.9" fill="#FFFFFF" />
      {/* i stem + crimson dot */}
      <rect x="63.6" y="12.1" width="5.2" height="17" rx="0.8" fill="#FFFFFF" />
      <circle cx="66.2" cy="6.6" r="3" fill="#F42A41" />
    </svg>
  );
}

/**
 * Compact 'bj' SVG monogram used in the floating circular quick-action button.
 */
export function BjMonogram({ className = 'w-[28px] h-[28px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none`}
      aria-hidden="true"
    >
      {/* b */}
      <path
        d="M3 4.5H8.1V13.8C9.4 12.1 11.4 11.2 13.8 11.2C18.5 11.2 21.9 14.7 21.9 19.7C21.9 24.7 18.5 28.2 13.8 28.2C11.3 28.2 9.4 27.3 8.1 25.6V27.8H3V4.5ZM12.5 24C15.1 24 16.9 22.2 16.9 19.7C16.9 17.2 15.1 15.4 12.5 15.4C10 15.4 8.1 17.2 8.1 19.7C8.1 22.2 10 24 12.5 24Z"
        fill="#FFFFFF"
      />
      {/* j */}
      <path
        d="M31.6 11.8V24.8C31.6 28.8 29.4 31.6 24.8 32.3L23.7 28.2C25.7 27.7 26.6 26.8 26.6 24.7V11.8H31.6Z"
        fill="#F42A41"
      />
      <circle cx="29.1" cy="6.6" r="2.8" fill="#F42A41" />
    </svg>
  );
}
