import { useEffect, useState } from 'react'
import { Search, Bell, Wallet, ArrowUpRight, ChevronRight, Megaphone, LayoutGrid, Bookmark, ClipboardList, Briefcase, Compass, ChevronsUpDown, User } from 'lucide-react'
import { IndiaFlag, USFlag, SamcoMark } from './Shared'

/* All screens are designed at 300 x 620 and scaled via `scale`. */
const W = 300
const H = 620

export function Phone({ scale = 1, children, time = '2:48', className = '', style, darkStatus = false }) {
  return (
    <div className={className} style={{ width: W * scale, height: H * scale, ...style }}>
      <div
        className="relative origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        {/* Bezel */}
        <div className="absolute inset-0 rounded-[46px] bg-gradient-to-b from-[#1e2a5a] via-[#0b1230] to-[#1e2a5a] p-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
          <div className="absolute -left-[3px] top-28 w-[3px] h-10 rounded-l bg-[#1e2a5a]" />
          <div className="absolute -left-[3px] top-44 w-[3px] h-14 rounded-l bg-[#1e2a5a]" />
          <div className="absolute -right-[3px] top-36 w-[3px] h-20 rounded-r bg-[#1e2a5a]" />
          <div className="relative w-full h-full rounded-[43px] bg-black p-[7px]">
            <div className="relative w-full h-full rounded-[37px] overflow-hidden bg-black">
              {/* Status bar */}
              <div className={`absolute top-0 inset-x-0 z-30 h-11 flex items-center justify-between px-7 text-[13px] font-semibold ${darkStatus ? 'text-slate-900' : 'text-white'}`}>
                <span className="tabular">{time}</span>
                <span className="flex items-center gap-1">
                  <svg viewBox="0 0 18 12" className="w-4 h-3" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                  <svg viewBox="0 0 16 12" className="w-4 h-3" fill="currentColor"><path d="M8 11.5l2.2-2.6a3.2 3.2 0 00-4.4 0zM3.4 6.6l1.4 1.6a4.8 4.8 0 016.4 0l1.4-1.6a7 7 0 00-9.2 0zM1 3.9l1.4 1.6a8.6 8.6 0 0111.2 0L15 3.9a10.8 10.8 0 00-14 0z" /></svg>
                  <span className="w-6 h-3 rounded-[4px] border border-current p-[1.5px]"><span className="block w-4/5 h-full bg-current rounded-[2px]" /></span>
                </span>
              </div>
              {/* Dynamic island */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 w-[92px] h-[26px] rounded-full bg-black flex items-center justify-end pr-3">
                <span className="w-2 h-2 rounded-full bg-[#1a1f3a] ring-1 ring-[#2b3566]" />
              </div>
              {children}
              {/* Home indicator */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-40 w-28 h-1 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Building blocks ---------- */
function TopBar({ name = 'John Doe' }) {
  return (
    <div className="flex items-center justify-between px-4 pt-12">
      <div className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 pr-3 pl-0.5 py-0.5">
        <span className="w-6 h-6 rounded-full bg-gradient-to-b from-blue-300 to-blue-600 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </span>
        <span className="text-[11px] text-white">{name}</span>
      </div>
      <div className="flex gap-2">
        {[Search, Bell, Wallet].map((I, k) => (
          <span key={k} className="relative w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
            <I className="w-3.5 h-3.5 text-white" />
            {k === 1 && <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-red-500" />}
          </span>
        ))}
      </div>
    </div>
  )
}

function NetWorth({ currency = '$', whole = '1000', dec = '72', profit = '0.19', label = 'Net Worth', toggle = true }) {
  return (
    <div className="px-4 pt-5 text-white">
      <div className="flex items-center justify-between text-[11px] text-white/80">
        <span className="flex items-center gap-1">{label}{label.startsWith('Your') && <ChevronsUpDown className="w-3 h-3" />}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </div>
      <div className="flex items-end justify-between mt-1">
        <div className="text-[30px] font-semibold tabular leading-none">
          {currency}{whole}<span className="text-[20px] text-white/70">.{dec}</span>
        </div>
        {toggle && (
          <span className="flex items-center gap-0.5 rounded-full bg-white/15 border border-white/25 p-0.5 text-[10px]">
            <span className="w-4 h-4 flex items-center justify-center">₹</span>
            <span className="w-4 h-4 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold">$</span>
          </span>
        )}
      </div>
      <div className="text-[11px] mt-2 text-white/75">Day's Profit <span className="text-emerald-400 tabular">{currency}{profit}</span></div>
    </div>
  )
}

/* Deterministic pseudo-random sparkline */
export function Sparkline({ w = 260, h = 70, seed = 3, color = '#3B82F6', trend = 'flat', fill = true }) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const n = 80
  const pts = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    let base
    if (trend === 'down') base = 0.3 + t * 0.45
    else if (trend === 'vdip') base = 0.35 + Math.sin(t * Math.PI) * 0.35 - (t > 0.9 ? (t - 0.9) * 4 : 0)
    else base = 0.45 + Math.sin(t * 7) * 0.08
    const y = Math.min(0.95, Math.max(0.05, base + (rnd() - 0.5) * 0.28))
    pts.push([t * w, y * h])
  }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const id = `sg${seed}${trend}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".18" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth="1.2" />
      <circle cx={pts[n - 1][0] - 1} cy={pts[n - 1][1]} r="2" fill={color} />
    </svg>
  )
}

function ProfitRing({ pct = '58.9', duration = '90 days' }) {
  return (
    <div className="w-[92px] h-[92px] rounded-full bg-gradient-to-b from-emerald-50 to-emerald-100/60 flex flex-col items-center justify-center text-center">
      <span className="text-emerald-600 text-[20px] font-semibold tabular leading-none">{pct}<span className="text-[11px]">%</span></span>
      <span className="text-[8px] text-slate-700 mt-1 leading-tight">Target Profit<br />Duration {duration}</span>
    </div>
  )
}

function PickCard({ cur = '$', ticker = 'IONL', name = 'GRANITESHARES 2X LON..', price = '18.88', change = '0.29 (0.02%)', category = 'US ETF for 90 Days', entry = '20.64', target = '30', sl = '15', slLabel = 'Stoploss', pct = '58.9', duration = '90 days', footer = 'Recommended on 26 Feb 2026', down = false, logo }) {
  return (
    <div className="mx-3 rounded-2xl bg-white shadow-sm border border-slate-100 overflow-hidden">
      <div className="flex items-center justify-between bg-gradient-to-r from-amber-50 to-white px-3 py-1.5 text-[8.5px]">
        <span className="text-amber-700 font-semibold flex items-center">{category} <ChevronRight className="w-2.5 h-2.5" /></span>
        <span className="text-slate-700 font-semibold">💰 Bargain Buy</span>
      </div>
      <div className="flex items-start gap-2 px-3 pt-2">
        <span className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[9px] text-slate-600 font-semibold shrink-0">{logo}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="text-[7px] font-bold bg-emerald-500 text-white px-1 rounded-sm">BUY</span>
            <span className="text-[11px] font-semibold text-slate-900">{ticker}</span>
          </div>
          <div className="text-[7.5px] text-slate-400 truncate">{name}</div>
        </div>
        <div className="text-right">
          <div className="text-[11px] font-semibold text-slate-900 tabular">{cur}{price}</div>
          <div className={`text-[7.5px] tabular ${down ? 'text-red-500' : 'text-emerald-500'}`}>{down ? '▴' : '▾'}{change}</div>
        </div>
      </div>
      <div className="px-1"><Sparkline h={55} seed={ticker.length * 7} trend={down ? 'down' : 'vdip'} /></div>
      <div className="flex items-center justify-between px-3 pb-1">
        <div className="space-y-1.5 text-[8px]">
          {[['Entry', entry], ['Target', target], [slLabel, sl]].map(([k, v]) => (
            <div key={k} className="flex gap-4"><span className="w-9 text-slate-400">{k}</span><span className="text-slate-800 font-medium tabular">{cur}{v}</span></div>
          ))}
        </div>
        <ProfitRing pct={pct} duration={duration} />
      </div>
      <div className="flex items-center justify-between px-3 pb-2.5">
        <span className="text-[6.5px] text-slate-400 flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-emerald-500" />{footer}</span>
        <span className="bg-[#0F172A] text-white text-[8px] font-semibold px-5 py-1.5 rounded-full">Buy</span>
      </div>
    </div>
  )
}

function TabBar({ market = 'IN' }) {
  const items = [[LayoutGrid, 'Home'], [Bookmark, 'Watchlist'], [ClipboardList, 'Orders'], [Briefcase, 'Portfolio'], [Compass, 'Discover']]
  return (
    <div className="absolute bottom-4 inset-x-2 z-30 flex items-center gap-1.5">
      <div className="w-11 h-11 rounded-full bg-white shadow-md flex flex-col items-center justify-center">
        {market === 'IN' ? <IndiaFlag className="w-4 h-4" /> : <USFlag className="w-4 h-4" />}
        <span className="text-[6.5px] font-semibold text-slate-700">{market === 'IN' ? 'IND' : 'US'} ⌃</span>
      </div>
      <div className="flex-1 h-11 rounded-full bg-white/95 shadow-md flex items-center justify-around px-1">
        {items.map(([I, l], k) => (
          <span key={l} className={`flex flex-col items-center gap-0.5 text-[6.5px] ${k === 0 ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
            <I className="w-3 h-3" />{l}
          </span>
        ))}
      </div>
    </div>
  )
}

function ApplyIPO({ text = '1 Live IPO - Apply Now !' }) {
  return (
    <div className="mx-3 rounded-2xl bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-100 flex items-center gap-2.5 px-3 py-2.5">
      <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm"><Megaphone className="w-4 h-4 text-slate-800" /></span>
      <div className="flex-1">
        <div className="text-[11px] text-slate-900 font-medium">Apply IPO</div>
        <div className="text-[7.5px] text-slate-500">{text}</div>
      </div>
      <ArrowUpRight className="w-3 h-3 text-slate-400" />
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-slate-800 font-medium">
      {children} <ArrowUpRight className="w-3 h-3 text-slate-400" />
    </div>
  )
}

const greenTop = 'bg-[radial-gradient(120%_70%_at_85%_10%,#1f6b4a_0%,#0b2b22_35%,#000_70%)]'

/* ---------- Screens ---------- */

/** US portfolio + Best picks IONL (used in several sections) */
export function USPicksScreen({ showTabBar = false }) {
  return (
    <div className={`absolute inset-0 ${greenTop}`}>
      <TopBar />
      <NetWorth />
      <div className="absolute top-[200px] inset-x-0 bottom-0 bg-[#F1F3F7] rounded-t-[22px]">
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-2 rounded-b-lg bg-black" />
        <div className="pt-2.5"><SectionTitle>Best Picks for You</SectionTitle></div>
        <PickCard logo="⩘" />
        <div className="mt-3"><SectionTitle>Discover other recent Ideas</SectionTitle></div>
        {showTabBar && <TabBar market="US" />}
      </div>
    </div>
  )
}

/** Hero back phone: All recommendations / US Equity */
export function HeroBackScreen() {
  const cards = [['90 Days', 'US ETFs to buy for 90 days', '180'], ['6 Month', 'US Stocks to buy for a 6 months', '24'], ['1 Year', 'US Bluechips to buy for a Year', '36']]
  return (
    <div className={`absolute inset-0 ${greenTop}`}>
      <TopBar />
      <NetWorth />
      <div className="absolute top-[200px] inset-x-0 bottom-0 rounded-t-[22px] bg-[radial-gradient(120%_80%_at_50%_0%,#6b5a12_0%,#2a2a10_40%,#111_75%)]">
        <div className="mx-auto mt-2 w-10 h-1 rounded bg-white/70" />
        <div className="text-center text-white font-semibold tracking-wide text-[16px] mt-3">ALL RECOMMENDATIONS</div>
        <div className="px-4 mt-3 text-white text-[18px] font-semibold">US Equity</div>
        <p className="px-4 mt-2 text-[9.5px] text-white/80 leading-snug">Explore equity trading ideas: Short term to long-term, suit every investor.</p>
        <div className="flex gap-2 px-3 mt-5">
          {cards.map(([t, d, n]) => (
            <div key={t} className="w-[105px] shrink-0 rounded-xl bg-white/10 border border-white/15 p-2 text-white">
              <div className="text-[14px]">{t}</div>
              <div className="text-[8px] text-white/70 leading-tight mt-0.5">{d}</div>
              <div className="mt-4 ml-auto w-12 rounded-md bg-gradient-to-b from-amber-200/40 to-transparent border-t-2 border-amber-300 text-center text-[11px]">{n}<div className="text-[6px] text-amber-300">BUY</div></div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-6 w-8 h-0.5 rounded bg-white/50" />
        <div className="absolute bottom-0 inset-x-0 h-14 bg-[#F1F3F7]" />
      </div>
    </div>
  )
}

/** Hero front phone: INR net worth, Apply IPO, NOIL */
export function HeroFrontScreen() {
  return (
    <div className={`absolute inset-0 ${greenTop}`}>
      <TopBar />
      <NetWorth currency="₹" whole="9,85,899" dec="70" profit="1,534.77" label="Your Net Worth" toggle={false} />
      <div className="absolute top-[200px] inset-x-0 bottom-0 bg-[#F1F3F7] rounded-t-[22px] pt-4">
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-2 rounded-b-lg bg-black" />
        <ApplyIPO />
        <div className="mt-2"><SectionTitle>Best Picks for You</SectionTitle></div>
        <PickCard cur="₹" ticker="NOIL" logo="N" name="" category="US ETF for 90 Days" entry="20.64" target="30" sl="15" />
      </div>
    </div>
  )
}

/** Indian market phone with DRASLTD + tab bar */
export function IndianScreen() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_80%_0%,#5b1f3a_0%,#1a0b16_45%,#000_75%)]">
      <TopBar />
      <div className="absolute top-[100px] inset-x-0 bottom-0 bg-[#F1F3F7] rounded-t-[22px] pt-4 overflow-hidden">
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-2 rounded-b-lg bg-black" />
        <ApplyIPO text="3 Live IPOs - Apply Now !" />
        <div className="mt-2"><SectionTitle>Discover other recent Ideas</SectionTitle></div>
        <PickCard cur="₹" ticker="DRASLTD" logo="UD" name="Drasltd" category="Mid-Small Caps for 3 Months" price="2,056.70" change="-141.00 (-6.42%)" down entry="2,327" target="2,724.95" sl="1,784.9" slLabel="Rev. SL" pct="32.5" duration="3 months" footer="Last updated 09 Mar 2026 at 10:40 AM" />
        <div className="flex justify-center gap-1 mt-3"><span className="w-6 h-1 rounded bg-slate-800" /><span className="w-6 h-1 rounded bg-slate-300" /></div>
        <div className="absolute bottom-0 inset-x-0 h-[120px] bg-[radial-gradient(120%_100%_at_50%_0%,#4b3f0e_0%,#1a1608_60%,#0b0b0b_100%)] rounded-t-[22px] text-white">
          <div className="text-center font-semibold tracking-wide text-[15px] mt-3">ALL RECOMMENDATIONS</div>
          <div className="px-4 text-[16px] mt-1">Equity</div>
        </div>
        <TabBar market="IN" />
      </div>
    </div>
  )
}

/** Splash screen (Download section back phone) */
export function SplashScreen() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_45%,#3b5bdb_0%,#1e2f8f_45%,#0a1240_100%)] text-white">
      <div className="absolute top-12 left-6 text-[9px] text-white/50">v1.4.1</div>
      <div className="absolute top-11 right-5 w-5 h-5 rounded-full bg-white/15 text-[10px] flex items-center justify-center">?</div>
      <div className="absolute inset-x-0 top-[200px] flex flex-col items-center">
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-sky-400/60 rounded-full" />
          <SamcoMark className="relative w-20 h-20 text-sky-300 drop-shadow-[0_0_20px_rgba(56,189,248,.8)]" color="#7dd3fc" />
        </div>
        <div className="mt-4 text-[20px] font-extrabold tracking-wide">SAMCO</div>
        <div className="text-[9px] text-white/70 text-center mt-1 leading-snug">Trade, Analyse &amp; Improve with<br />Samco Trading App</div>
      </div>
      <div className="absolute bottom-10 inset-x-3 rounded-2xl bg-white text-slate-900 flex items-center gap-2 px-3 py-3 shadow-lg">
        <span className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center"><User className="w-4 h-4 text-blue-600" /></span>
        <div><div className="text-[10px] font-semibold">John Doe</div><div className="text-[7.5px] text-slate-400">XSC00101</div></div>
      </div>
    </div>
  )
}

/* Floating glass market pill used in hero */
export function MarketPill({ flag = 'US', title, time, className = '' }) {
  return (
    <div className={`rounded-2xl bg-slate-900/55 backdrop-blur-xl border border-white/15 px-5 py-3.5 text-white shadow-2xl ${className}`}>
      <div className="flex items-center gap-2.5 text-[15px] sm:text-[19px] font-semibold">
        {flag === 'US' ? <USFlag className="w-6 h-6" /> : <IndiaFlag className="w-6 h-6" />}
        {title}
      </div>
      <div className="mt-2 text-[14px] sm:text-[17px] font-medium">{time}</div>
    </div>
  )
}

/* Responsive scale helper: returns `desktop` scale on wide screens, `mobile` otherwise */
export function useResponsiveScale(desktop, mobile, bp = 768) {
  const get = () => (typeof window !== 'undefined' && window.innerWidth < bp ? mobile : desktop)
  const [s, setS] = useState(get)
  useEffect(() => {
    const on = () => setS(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [desktop, mobile, bp])
  return s
}
