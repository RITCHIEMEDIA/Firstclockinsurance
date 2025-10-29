export function FirstClockLogo() {
  return (
    <svg viewBox="0 0 200 200" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Clock circle */}
      <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="3" />

      {/* Clock numbers - simplified to marks */}
      <line x1="100" y1="15" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
      <line x1="100" y1="170" x2="100" y2="185" stroke="currentColor" strokeWidth="2" />
      <line x1="15" y1="100" x2="30" y2="100" stroke="currentColor" strokeWidth="2" />
      <line x1="170" y1="100" x2="185" y2="100" stroke="currentColor" strokeWidth="2" />

      {/* Hour hand */}
      <line x1="100" y1="100" x2="100" y2="60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

      {/* Minute hand */}
      <line x1="100" y1="100" x2="135" y2="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

      {/* Center dot */}
      <circle cx="100" cy="100" r="6" fill="currentColor" />

      {/* Gold accent - small shield shape at bottom right */}
      <path
        d="M 140 130 L 155 120 L 155 135 Q 155 145 147.5 150 Q 140 145 140 135 Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  )
}
