import { useState } from 'react'
import { Phone, USPicksScreen, useResponsiveScale } from './Phone'

const PRODUCTS = [
  { id: 'Samco App', desc: 'Get equity, options, futures & ETF recommendations with full rationale, smart execution, live alerts & risk control—all on the Samco App.' },
  { id: 'Samco Web', desc: 'A powerful browser-based trading terminal with advanced charts, option chains, baskets and lightning-fast order placement—no installs needed.' },
  { id: 'Samco Options Trading', desc: 'Trade options smarter with Option Store, strategy builders, payoff charts, Greeks and real-time risk metrics in one place.' },
  { id: 'Samco + Trading View', desc: 'Analyse with TradingView-powered charts, 100+ indicators and drawing tools, then trade directly from the chart with Samco.' },
  { id: 'Margin Trading Facility', desc: 'Buy more with MTF—get up to 4x leverage on 1000+ approved stocks at transparent interest rates with complete control.' },
  { id: 'Trade API', desc: 'Build and automate your strategies with Samco Trade API—free, fast and well-documented REST & WebSocket APIs for algo traders.' },
  { id: 'RankMF', desc: 'Invest in the right mutual funds with RankMF—research-driven rankings, direct plans and zero commission SIPs.' },
]

export default function InvestingEasy() {
  const [active, setActive] = useState(PRODUCTS[0].id)
  const current = PRODUCTS.find((p) => p.id === active)
  const scale = useResponsiveScale(1.38, 0.94, 1280)

  return (
    <section id="products" className="relative overflow-hidden bg-[linear-gradient(135deg,#DCE7FB_0%,#E8F0FE_35%,#EEF6FB_70%,#E0EDFB_100%)] pt-20 sm:pt-28 pb-0">
      <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[96px] grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] gap-10 items-start">
        <div className="lg:pt-12 pb-12 sm:pb-16 min-w-0">
          <h2 className="text-[36px] sm:text-[52px] xl:text-[60px] font-bold leading-[1.15] text-[#2a2a2a]">
            Investing Made Easy<br />with <span className="text-[#2563EB]">Samco</span>
          </h2>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-x-5 sm:gap-y-4 max-w-[680px]">
            {PRODUCTS.map((p) => {
              const on = p.id === active
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`rounded-full px-4 py-2.5 sm:px-6 sm:py-3.5 text-[15px] sm:text-[19px] transition-all duration-200 border ${
                    on ? 'bg-[#DBEAFE] border-[#93C5FD] text-[#1E40AF] shadow-[0_6px_16px_rgba(37,99,235,.18)]' : 'bg-white border-white text-slate-800 hover:border-[#93C5FD]'
                  }`}
                >
                  {p.id}
                </button>
              )
            })}
          </div>

          <p key={active} className="mt-7 max-w-[690px] text-[18px] sm:text-[21px] leading-relaxed text-slate-600 animate-fadeUp">
            {current.desc}
          </p>

          <div className="mt-14 flex flex-wrap items-center gap-8 text-[19px] sm:text-[22px] text-[#1E40AF] font-medium">
            <span className="flex items-center gap-4">
              <svg viewBox="0 0 24 24" className="w-9 h-9"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="#16A34A" /><path d="M8 12l3 3 5-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
              SEBI Registered
            </span>
            <span className="hidden sm:block w-px h-6 bg-slate-300" />
            <span className="flex items-center gap-4">
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="#2563EB" strokeWidth="2"><circle cx="12" cy="9" r="3.2" /><path d="M6 19c1-3 3.4-4.5 6-4.5s5 1.5 6 4.5" /><path d="M3 12a9 9 0 0115-6.7M21 12a9 9 0 01-15 6.7" strokeLinecap="round" /></svg>
              5.5 Lakh+ Investors
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end self-end min-w-0 w-full">
          <div className="h-[440px] sm:h-[580px]" style={{ clipPath: 'inset(-80px -20px 0 -20px)' }}>
            <Phone scale={scale} key={active} className="animate-fadeUp"><USPicksScreen /></Phone>
          </div>
        </div>
      </div>
    </section>
  )
}
