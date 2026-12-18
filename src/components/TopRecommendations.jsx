import { useRef, useState } from 'react'
import { Lock } from 'lucide-react'
import { MarketToggle, ArrowBtn } from './Shared'

const DATA = {
  IN: {
    cur: '₹',
    cards: [
      { letter: 'A', ticker: 'AETHER-EQ', name: 'Aether Industries Limited', entry: '1,688.0', target: '2,101.5', sl: '1,772.4', slLabel: 'Rev. SL', profit: '24.50', date: '30 Oct 2026' },
      { letter: 'S', ticker: 'SHYAMME...', name: 'Shyam Metalics And Energy Limited', entry: '1,314.4', target: '1,636.4', sl: '1,157.6', slLabel: 'Stoploss', profit: '24.50', date: '13 Nov 2026' },
      { locked: true, entry: '2,181.7', target: '2,716.2', sl: '2,290.8', slLabel: 'Rev. SL', profit: '24.50', date: '28 Sep 2026' },
      { locked: true, entry: '10,148.5', target: '12,634.3', sl: '8,937.8', slLabel: 'Stoploss', profit: '24.49', date: '18 Nov 2026' },
      { locked: true, entry: '3,412.9', target: '4,248.1', sl: '3,004.2', slLabel: 'Stoploss', profit: '24.47', date: '21 Nov 2026' },
      { locked: true, entry: '742.3', target: '924.0', sl: '653.1', slLabel: 'Rev. SL', profit: '24.48', date: '25 Nov 2026' },
    ],
  },
  US: {
    cur: '$',
    cards: [
      { letter: 'I', ticker: 'IONL', name: 'GraniteShares 2x Long IONQ ETF', entry: '20.64', target: '30.00', sl: '15.00', slLabel: 'Stoploss', profit: '58.90', date: '26 Nov 2026' },
      { letter: 'N', ticker: 'NVDA', name: 'NVIDIA Corporation', entry: '178.40', target: '214.10', sl: '160.50', slLabel: 'Stoploss', profit: '20.01', date: '19 Nov 2026' },
      { locked: true, entry: '412.25', target: '489.90', sl: '380.10', slLabel: 'Stoploss', profit: '18.84', date: '12 Nov 2026' },
      { locked: true, entry: '96.70', target: '118.20', sl: '86.40', slLabel: 'Rev. SL', profit: '22.23', date: '07 Nov 2026' },
      { locked: true, entry: '233.15', target: '281.60', sl: '209.80', slLabel: 'Stoploss', profit: '20.78', date: '02 Nov 2026' },
      { locked: true, entry: '58.32', target: '71.90', sl: '51.75', slLabel: 'Rev. SL', profit: '23.28', date: '28 Oct 2026' },
    ],
  },
}

function RecCard({ c, cur }) {
  return (
    <article
      className={`snap-start shrink-0 w-[300px] sm:w-[352px] rounded-[28px] bg-white p-6 transition hover:-translate-y-1 ${
        c.locked ? 'border border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.08)]' : 'border-2 border-[#60A5FA] shadow-[0_10px_30px_rgba(37,99,235,0.12)]'
      }`}
    >
      {c.locked ? (
        <div className="flex items-center gap-5 rounded-2xl bg-[#F1F5F9]/70 border border-slate-100 px-4 py-3.5 -mx-1 -mt-1">
          <span className="w-[58px] h-[58px] rounded-full bg-white shadow flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6 text-amber-500" fill="#F59E0B" strokeWidth={2.2} />
          </span>
          <span className="text-[20px] leading-snug text-slate-800">Unlock all recommendations</span>
        </div>
      ) : (
        <header className="flex gap-3 min-h-[78px]">
          <span className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-white text-[24px] font-bold flex items-center justify-center shrink-0 shadow-md">
            {c.letter}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">Buy</span>
              <span className="text-[21px] font-bold text-slate-800 truncate">{c.ticker}</span>
            </div>
            <div className="text-[16px] text-slate-500 leading-tight mt-1">{c.name}</div>
          </div>
        </header>
      )}

      <dl className="mt-6 space-y-5 text-[18px]">
        {[['Entry', c.entry], ['Rev. Target', c.target], [c.slLabel, c.sl]].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <dt className="text-slate-600">{k}</dt>
            <dd className="font-bold text-slate-800 tabular">{cur}{v}</dd>
          </div>
        ))}
      </dl>

      <div className={`mt-6 flex items-center justify-between rounded-2xl border border-[#A7F3D0] px-5 py-4 ${c.locked ? 'bg-[#D1FAE5]' : 'bg-[#ECFDF5]'}`}>
        <span className="text-[18px] font-medium text-emerald-800">Target Profit</span>
        <span className="text-[21px] font-bold text-emerald-700 tabular">{c.profit}%</span>
      </div>

      <p className="mt-6 flex items-center gap-2 text-[16px] text-slate-500">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.15)]" />
        Recommended on {c.date}
      </p>
    </article>
  )
}

export default function TopRecommendations() {
  const [market, setMarket] = useState('IN')
  const track = useRef(null)
  const { cur, cards } = DATA[market]

  const scroll = (dir) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * 394, behavior: 'smooth' })
  }

  return (
    <section id="research" className="relative z-10 -mt-12 rounded-t-[32px] bg-ice pt-16 pb-20 sm:pb-24 overflow-hidden">
      <div className="container-x text-center">
        <h2 className="text-[34px] sm:text-[50px] font-bold text-slate-800">
          <span className="text-[#1D4ED8] bg-gradient-to-r from-[#2563EB] to-[#1E40AF] bg-clip-text">Top Recommendation</span> for you
        </h2>
        <p className="mt-6 max-w-[980px] mx-auto text-[17px] sm:text-[23px] text-slate-600 leading-relaxed">
          Get daily stock recommendations for Intraday, Options and Long Term picks with detailed analysis reports.
        </p>
        <div className="mt-10"><MarketToggle value={market} onChange={setMarket} /></div>
      </div>

      <div className="relative max-w-[1900px] mx-auto mt-12">
        <ArrowBtn dir="left" onClick={() => scroll(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 z-10" />
        <div ref={track} key={market} className="flex gap-6 sm:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth scroll-pl-5 sm:scroll-pl-16 xl:scroll-pl-[140px] px-5 sm:px-16 xl:pl-[140px] sm:pr-16 py-4 animate-fadeUp">
          {cards.map((c, i) => <RecCard key={i} c={c} cur={cur} />)}
        </div>
        <ArrowBtn dir="right" onClick={() => scroll(1)} className="absolute right-3 top-1/2 -translate-y-1/2 z-10" />
      </div>

      <div className="mt-16 sm:mt-24 px-4 text-center">
        <a href="#/open-account" className="btn-primary inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-10 py-3.5 sm:py-4 text-[16px] sm:text-[20px] font-bold">
          <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
            <Lock className="w-4 h-4 text-blue-700" fill="#1D4ED8" />
          </span>
          Unlock all Recommendations now
        </a>
      </div>
    </section>
  )
}
