/** Logo: roket kecil di dalam kotak transparan. */
export function RocketMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size * 0.7} height={size} viewBox="150 30 220 330" aria-hidden="true">
      <path d="M260 40C300 80 315 150 310 240H210C205 150 220 80 260 40Z" fill="#FFFFFF" />
      <path d="M260 40C300 80 315 150 310 240H260Z" fill="#DCEBFF" />
      <circle cx="260" cy="140" r="26" fill="#1E6FE0" stroke="#FFFFFF" strokeWidth="8" />
      <polygon points="210,190 165,280 212,250" fill="#FFFFFF" />
      <polygon points="310,190 355,280 308,250" fill="#C4DDFA" />
      <path d="M234 250Q260 350 286 250Z" fill="#FFB547" />
    </svg>
  );
}

/** Maskot besar di hero: roket putih meluncur dengan jejak dan asap. */
export function RocketHero() {
  return (
    <svg className="hero-rocket" viewBox="0 0 520 440" aria-hidden="true">
      <path d="M20 420C80 380 70 300 150 300S240 360 270 300" fill="none" stroke="#FFFFFF"
        strokeWidth="3" strokeDasharray="10 10" opacity=".9" />
      <circle cx="250" cy="330" r="26" fill="#FFFFFF" opacity=".85" />
      <circle cx="215" cy="350" r="20" fill="#FFFFFF" opacity=".75" />
      <circle cx="278" cy="352" r="16" fill="#FFFFFF" opacity=".7" />
      <g transform="translate(70 -20) rotate(35 260 200)">
        <g className="rocket-flame">
          <path d="M236 252Q260 360 284 252Z" fill="#FFB547" />
          <path d="M248 252Q260 310 272 252Z" fill="#FF7A3D" />
        </g>
        <rect x="226" y="238" width="68" height="18" rx="5" fill="#A9CCF7" />
        <polygon points="210,180 160,280 214,252" fill="#FFFFFF" />
        <polygon points="210,180 160,280 186,262" fill="#DCEBFF" />
        <polygon points="310,180 360,280 306,252" fill="#C4DDFA" />
        <path d="M260 30C304 74 320 150 312 242H208C200 150 216 74 260 30Z" fill="#FFFFFF" />
        <path d="M260 30C304 74 320 150 312 242H260Z" fill="#E3EFFF" />
        <path d="M260 30C276 46 288 66 296 88H224C232 66 244 46 260 30Z" fill="#C4DDFA" />
        <circle cx="260" cy="148" r="30" fill="#1E6FE0" stroke="#FFFFFF" strokeWidth="9" />
        <circle cx="251" cy="139" r="10" fill="#8EC1FF" />
        <rect x="258" y="196" width="4" height="40" rx="2" fill="#C4DDFA" />
      </g>
    </svg>
  );
}

/** Pegunungan low-poly di bawah hero. */
export function Mountains() {
  return (
    <svg className="mountains" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="0,200 0,120 160,60 330,140 520,40 700,130 880,70 1060,150 1250,50 1440,120 1440,200" fill="#DCEBFF" />
      <polygon points="0,200 0,150 220,100 400,170 620,90 820,165 1040,105 1240,170 1440,130 1440,200" fill="#F5F9FF" />
      <polygon points="160,60 330,140 220,100" fill="#FFFFFF" />
      <polygon points="520,40 700,130 620,90" fill="#FFFFFF" />
      <polygon points="1250,50 1440,120 1240,170" fill="#EAF3FF" />
    </svg>
  );
}
