/** Psyren logo — the curled, sleeping cat. Pure SVG line art (stroke = currentColor). */
export function CatMark({ className = "", strokeWidth = 9 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 200 210" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* head + ears */}
      <path d="M62 116 C52 96 48 70 53 46 L57 30 C59 23 66 22 71 26 L89 42 C102 37 116 37 128 41 L144 22 C149 17 156 19 157 26 L162 60 C167 80 168 100 162 116" />
      {/* round body sweeping around */}
      <path d="M162 116 C178 136 180 166 162 186 C140 208 96 210 70 192 C48 177 42 150 54 128" />
      {/* tail curling inside */}
      <path d="M66 132 C50 148 52 176 74 186 C86 191 100 193 112 192" />
      {/* front paw */}
      <path d="M62 120 C70 132 84 132 92 126 C110 122 128 122 146 124" />
      {/* inner hind leg curve */}
      <path d="M86 140 C92 154 106 150 112 140 C122 128 142 134 144 156" />
      {/* closed eyes */}
      <path d="M78 84 C84 91 94 91 99 85" strokeWidth={strokeWidth * 0.78} />
      <path d="M122 82 C127 89 137 89 142 82" strokeWidth={strokeWidth * 0.78} />
      {/* nose + smile */}
      <path d="M106 92 L114 92 L110 97 Z" fill="currentColor" strokeWidth={strokeWidth * 0.5} />
      <path d="M98 100 C102 106 108 105 110 98 C112 105 118 106 122 100" strokeWidth={strokeWidth * 0.7} />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid place-items-center w-9 h-9 rounded-xl shadow-[0_0_24px_-6px_rgba(200,149,110,.45)]" style={{ background: "linear-gradient(135deg, #f0e6d8, #d4b08a)" }}>
        <CatMark className="w-6 h-6" strokeWidth={11} />
      </span>
      <span className="font-display font-medium tracking-[-0.04em] text-paper text-lg">Psyren</span>
    </span>
  );
}
