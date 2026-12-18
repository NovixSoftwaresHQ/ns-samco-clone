import { useState } from 'react'

/* ---------- Brand logo ---------- */
export function SamcoMark({ className = 'w-6 h-6', color = 'currentColor' }) {
  // Stylised pinwheel-like mark (original drawing)
  return (
    <svg viewBox="0 0 32 32" className={className} fill={color} aria-hidden="true">
      <path d="M3 4h7l6 8-4 4z" />
      <path d="M29 4h-7l-6 8 4 4z" opacity=".9" />
      <path d="M3 28h7l6-8-4-4z" opacity=".9" />
      <path d="M22 28h7l-9-12-4 4z" />
    </svg>
  )
}

export function Logo({ dark = true }) {
  return (
    <a href="#" className={`flex flex-col leading-none select-none ${dark ? 'text-white' : 'text-slate-900'}`}>
      <span className="flex items-center gap-0.5 text-[26px] font-extrabold tracking-tight">
        <SamcoMark className="w-6 h-6" />
        SAMCO
      </span>
      <span className="text-[11px] font-extrabold italic tracking-wide mt-0.5 flex items-center gap-1">
        TRADING APP
        <svg viewBox="0 0 10 10" className="w-2 h-2" fill="currentColor"><path d="M2 1l6 4-6 4z" /></svg>
      </span>
    </a>
  )
}

/* ---------- Flags ---------- */
export function IndiaFlag({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} rounded-full shadow-sm`} aria-hidden="true">
      <clipPath id="inc"><circle cx="16" cy="16" r="16" /></clipPath>
      <g clipPath="url(#inc)">
        <rect width="32" height="11" fill="#FF9933" />
        <rect y="11" width="32" height="10" fill="#fff" />
        <rect y="21" width="32" height="11" fill="#138808" />
        <circle cx="16" cy="16" r="3.6" fill="none" stroke="#000080" strokeWidth="1" />
        <circle cx="16" cy="16" r="0.9" fill="#000080" />
      </g>
    </svg>
  )
}

export function USFlag({ className = 'w-7 h-7' }) {
  const stripes = Array.from({ length: 7 })
  return (
    <svg viewBox="0 0 32 32" className={`${className} rounded-full shadow-sm`} aria-hidden="true">
      <clipPath id="usc"><circle cx="16" cy="16" r="16" /></clipPath>
      <g clipPath="url(#usc)">
        <rect width="32" height="32" fill="#fff" />
        {stripes.map((_, i) => (
          <rect key={i} y={i * 4.6} width="32" height="2.3" fill="#B22234" />
        ))}
        <rect width="15" height="16" fill="#3C3B6E" />
        {[3, 7, 11].map((y) => [3, 7, 11].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r=".8" fill="#fff" />))}
      </g>
    </svg>
  )
}

/* ---------- Market switch (Indian / US) ---------- */
export function MarketToggle({ value, onChange }) {
  const tabs = [
    { id: 'IN', label: 'Indian Stock Market', Flag: IndiaFlag },
    { id: 'US', label: 'US Stock Market', Flag: USFlag },
  ]
  return (
    <div className="inline-flex max-w-full bg-white border border-[#E2E8F0] rounded-full p-1 shadow-sm">
      {tabs.map(({ id, label, Flag }) => {
        const active = value === id
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center gap-1.5 sm:gap-2.5 rounded-full px-3 sm:px-6 py-2 sm:py-2.5 text-[12px] sm:text-[17px] font-semibold whitespace-nowrap transition-all duration-300 ${
              active ? 'bg-[#1E3A8A] text-white shadow-lg shadow-blue-900/30' : 'text-slate-700 hover:text-blue-700'
            }`}
          >
            <Flag className="w-5 h-5 sm:w-8 sm:h-8 shrink-0" />
            {label}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Circular arrow button ---------- */
export function ArrowBtn({ dir = 'left', onClick, className = '', disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'left' ? 'Previous' : 'Next'}
      className={`w-12 h-12 rounded-full bg-white shadow-[0_6px_20px_rgba(15,23,42,0.12)] flex items-center justify-center text-blue-700 hover:bg-blue-50 transition disabled:opacity-40 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {dir === 'left' ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </button>
  )
}

/* ---------- Star rating ---------- */
export function Stars({ rating }) {
  return (
    <div className="flex gap-2">
      {[0, 1, 2, 3, 4].map((i) => {
        const full = rating >= i + 1
        const half = !full && rating > i
        if (!full && !half) return null
        return (
          <svg key={i} viewBox="0 0 24 24" className="w-6 h-6">
            <defs>
              <linearGradient id={`half${i}`}>
                <stop offset="50%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"
              fill={full ? '#FBBF24' : `url(#half${i})`}
              stroke="#FBBF24"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        )
      })}
    </div>
  )
}

/* ---------- Avatar (illustrated, no external images) ---------- */
const avatarPalettes = [
  ['#FDE68A', '#7C2D12', '#B45309'],
  ['#BFDBFE', '#1F2937', '#92400E'],
  ['#C7D2FE', '#111827', '#A16207'],
  ['#FBCFE8', '#3F1D0B', '#C2410C'],
  ['#BBF7D0', '#1E1B4B', '#9A3412'],
]
export function Avatar({ i = 0, size = 48, className = '' }) {
  const [bg, hair, skin] = avatarPalettes[i % avatarPalettes.length]
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={`rounded-full ${className}`} aria-hidden="true">
      <rect width="48" height="48" fill={bg} />
      <circle cx="24" cy="21" r="9" fill={skin} opacity=".85" />
      <path d={i % 2 ? 'M14 19c0-7 5-11 10-11s10 4 10 11c-2-4-6-5-10-5s-8 1-10 5z' : 'M13 24c0-11 5-15 11-15s11 4 11 15c-1-6-5-9-11-9s-10 3-11 9z'} fill={hair} />
      <path d="M8 48c2-9 9-13 16-13s14 4 16 13z" fill={i % 2 ? '#1D4ED8' : '#DB2777'} />
    </svg>
  )
}

/* ---------- Accordion helper (smooth height) ---------- */
export function Collapse({ open, children }) {
  return (
    <div className={`grid transition-all duration-500 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}

export function useToggle(initial = false) {
  const [v, set] = useState(initial)
  return [v, () => set((x) => !x), set]
}
