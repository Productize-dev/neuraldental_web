// Decorative dental SVG motifs used as background elements throughout the page

export function ToothSVG({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crown */}
      <path
        d="M9 5C9 5 5 7 5 16C5 23 7 30 9 34C10 37 10 44 11 50C11.5 53 13 55 15 55C17 55 18 53 18.5 49L19 42H21L22 49C22.5 53 23 55 25 55C27 55 28.5 53 29 50C30 44 30 37 31 34C33 30 35 23 35 16C35 7 31 5 31 5C29 3 27 2 24 2C21 2 18 3 16 4C13 4.5 10 5 9 5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Shine on crown */}
      <path
        d="M13 11C13 11 15 9 19 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Second smaller shine */}
      <path
        d="M13 15C13 15 14 14 16 14"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  )
}

export function MolarSVG({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Molar crown - wider, flatter */}
      <path
        d="M10 12C10 12 6 14 6 22C6 28 8 34 10 36C10 36 10 44 11 50C11.5 53 13 55 15 55C17 55 18 52 18 48H20V54C20 56 21 57 23 57C25 57 26 55 26 54V48H28V54C28 56 29 57 31 57C33 57 34 55 34 54V48H36C36 52 37 55 39 55C41 55 42.5 53 43 50C44 44 44 36 44 36C46 34 48 28 48 22C48 14 44 12 44 12C40 9 34 8 27 8C20 8 14 9 10 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Cusps on top */}
      <path d="M16 14C16 10 20 8 20 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M34 14C34 10 30 8 30 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      {/* Central groove */}
      <line x1="27" y1="16" x2="27" y2="30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
      <line x1="18" y1="23" x2="36" y2="23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
}

export function ToothbrushSVG({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Handle */}
      <rect x="9" y="28" width="6" height="48" rx="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Head */}
      <rect x="6" y="4" width="12" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Bristles */}
      <line x1="9" y1="10" x2="9" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="10" x2="12" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="15" y1="10" x2="15" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="16" x2="9" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="12" y1="16" x2="12" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="15" y1="16" x2="15" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

export function ShineSVG({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 4-point star sparkle */}
      <path d="M16 2L17.5 14.5L30 16L17.5 17.5L16 30L14.5 17.5L2 16L14.5 14.5L16 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

export function DentalMirrorSVG({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mirror circle */}
      <circle cx="12" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Reflection line inside mirror */}
      <path d="M8 8C9 6 11 5 13 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      {/* Handle */}
      <line x1="12" y1="18" x2="12" y2="68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Handle grip lines */}
      <line x1="9" y1="38" x2="15" y2="38" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <line x1="9" y1="44" x2="15" y2="44" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <line x1="9" y1="50" x2="15" y2="50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

export function CrosshairSVG({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
      <line x1="16" y1="2" x2="16" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="24" x2="16" y2="30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="2" y1="16" x2="8" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="24" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function PlusSVG({ className = "", size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Full scattered background pattern
export function ToothPattern({ className = "", opacity = 0.06, dark = false }: { className?: string; opacity?: number; dark?: boolean }) {
  const color = dark ? "text-white" : "text-primary"
  const colorAlt = dark ? "text-white" : "text-foreground"
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Top left */}
      <ToothSVG className={`absolute -top-6 -left-6 ${color} rotate-[-18deg]`} size={88} />
      <MolarSVG className={`absolute top-10 left-16 ${colorAlt} rotate-[12deg]`} size={52} />
      <ShineSVG className={`absolute top-28 left-6 ${color}`} size={22} />

      {/* Top right */}
      <ToothSVG className={`absolute -top-4 right-10 ${color} rotate-[14deg]`} size={72} />
      <DentalMirrorSVG className={`absolute top-8 right-2 ${colorAlt} rotate-[-20deg]`} size={56} />
      <ShineSVG className={`absolute top-4 right-36 ${color}`} size={16} />

      {/* Mid left */}
      <ToothbrushSVG className={`absolute top-1/3 left-2 ${color} rotate-[-8deg]`} size={44} />
      <CrosshairSVG className={`absolute top-1/2 left-20 ${colorAlt}`} size={26} />
      <PlusSVG className={`absolute top-2/3 left-8 ${color}`} size={16} />

      {/* Mid right */}
      <MolarSVG className={`absolute top-1/3 right-0 ${color} rotate-[22deg]`} size={64} />
      <ShineSVG className={`absolute top-1/2 right-20 ${colorAlt}`} size={14} />
      <PlusSVG className={`absolute top-2/3 right-10 ${color}`} size={18} />

      {/* Bottom */}
      <ToothSVG className={`absolute bottom-6 left-8 ${colorAlt} rotate-[10deg]`} size={60} />
      <DentalMirrorSVG className={`absolute bottom-4 right-4 ${color} rotate-[6deg]`} size={48} />
      <ToothbrushSVG className={`absolute bottom-2 right-32 ${colorAlt} rotate-[-15deg]`} size={38} />
      <CrosshairSVG className={`absolute bottom-20 left-1/3 ${color}`} size={20} />
    </div>
  )
}
