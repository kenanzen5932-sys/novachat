export function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-29.45 0 466.9 466.9"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <linearGradient
        id="google-play-grad-1"
        gradientUnits="userSpaceOnUse"
        y1="112.094"
        x2="261.746"
        y2="112.094"
      >
        <stop offset="0" stopColor="#63be6b" />
        <stop offset="0.506" stopColor="#5bbc6a" />
        <stop offset="1" stopColor="#4ab96a" />
      </linearGradient>
      <linearGradient
        id="google-play-grad-2"
        gradientUnits="userSpaceOnUse"
        x1="0.152"
        y1="223.393"
        x2="179.896"
        y2="223.393"
      >
        <stop offset="0" stopColor="#3ec6f2" />
        <stop offset="1" stopColor="#45afe3" />
      </linearGradient>
      <linearGradient
        id="google-play-grad-3"
        gradientUnits="userSpaceOnUse"
        x1="179.896"
        y1="229.464"
        x2="407.976"
        y2="229.464"
      >
        <stop offset="0" stopColor="#faa51a" />
        <stop offset="0.387" stopColor="#fab716" />
        <stop offset="0.741" stopColor="#fac412" />
        <stop offset="1" stopColor="#fac80f" />
      </linearGradient>
      <linearGradient
        id="google-play-grad-4"
        gradientUnits="userSpaceOnUse"
        x1="1.744"
        y1="345.521"
        x2="272.296"
        y2="345.521"
      >
        <stop offset="0" stopColor="#ec3b50" />
        <stop offset="1" stopColor="#e7515b" />
      </linearGradient>
      <path
        fill="url(#google-play-grad-1)"
        d="M261.7 142.3L15 1.3C11.9-.5 8-.4 5 1.4c-3.1 1.8-5 5-5 8.6 0 0 .1 13 .2 34.4l179.7 179.7 81.8-81.8z"
      />
      <path
        fill="url(#google-play-grad-2)"
        d="M.2 44.4C.5 121.6 1.4 309 1.8 402.3L180 224.1.2 44.4z"
      />
      <path
        fill="url(#google-play-grad-3)"
        d="M402.9 223l-141.2-80.7-81.9 81.8 92.4 92.4L403 240.3c3.1-1.8 5-5.1 5-8.6 0-3.6-2-6.9-5.1-8.7z"
      />
      <path
        fill="url(#google-play-grad-4)"
        d="M1.7 402.3c.2 33.3.3 54.6.3 54.6 0 3.6 1.9 6.9 5 8.6 3.1 1.8 6.9 1.8 10 0l255.3-148.9-92.4-92.4L1.7 402.3z"
      />
    </svg>
  );
}

export const googlePlayButtonClass =
  "inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-3 text-center text-xs font-semibold leading-tight text-black shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition hover:scale-[1.03] hover:bg-neutral-100 sm:gap-2 sm:px-6 sm:text-sm";
