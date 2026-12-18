export function HeroRoutes() {
  return (
    <svg className="hero-routes" viewBox="0 0 900 640" aria-hidden>
      <defs>
        <radialGradient id="hub" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FF3B41" stopOpacity=".95" />
          <stop offset="1" stopColor="#FF3B41" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arc" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".45" />
          <stop offset="1" stopColor="#fff" stopOpacity=".05" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#arc)" strokeWidth="1.3">
        <path id="r1" d="M470 440 Q 330 190 120 150" />
        <path id="r2" d="M470 440 Q 470 170 590 90" />
        <path id="r3" d="M470 440 Q 650 250 820 210" />
        <path id="r4" d="M470 440 Q 640 430 800 500" />
        <path id="r5" d="M470 440 Q 320 500 150 560" />
        <path id="r6" d="M470 440 Q 420 330 360 380" />
      </g>
      {([
        ["r1", "6s"],            // no begin — matches the prototype's r1
        ["r2", "5s",   "-2s"],
        ["r3", "7s",   "-1s"],
        ["r4", "5.5s", "-3s"],
        ["r5", "6.5s", "-4s"],
        ["r6", "3.5s", "-1s"],
      ] as const).map(([id, dur, begin]) => (
        <circle key={id} className="dot" r="3.2" fill="#fff">
          <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
      <g fill="rgba(255,255,255,.75)">
        <circle cx="120" cy="150" r="4" /><circle cx="590" cy="90" r="4" />
        <circle cx="820" cy="210" r="4" /><circle cx="800" cy="500" r="4" />
        <circle cx="150" cy="560" r="4" /><circle cx="360" cy="380" r="4" />
      </g>
      <circle
        cx="470" cy="440" r="60" fill="url(#hub)"
        style={{ transformOrigin: "470px 440px", animation: "hub-pulse 3s ease-in-out infinite" }}
      />
      <circle cx="470" cy="440" r="7" fill="#fff" />
      <text
        x="488" y="470" fill="#fff" fontSize="14" fontWeight="700"
        fontFamily="var(--font-heading, Montserrat, sans-serif)" letterSpacing=".12em"
      >
        LAGOS · MMIA
      </text>
    </svg>
  );
}