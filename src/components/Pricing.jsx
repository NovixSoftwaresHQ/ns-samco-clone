import { useState } from 'react'
import { DollarSign, ScanSearch, BarChart3, LineChart, ArrowLeftRight, HandCoins, Copy, MessageSquareDiff, LogIn, CalendarCheck, Percent, SquareCheck, Info, Crown, Check, Landmark } from 'lucide-react'
import { MarketToggle } from './Shared'

const CATEGORIES = [
  { label: 'US Stocks', icon: DollarSign, isNew: true },
  { label: 'Stocks', icon: ScanSearch },
  { label: 'F&O', icon: BarChart3 },
  { label: 'MTF', icon: LineChart },
  { label: 'ETF’s', icon: ArrowLeftRight },
  { label: 'Mutual Funds', icon: HandCoins },
  { label: 'Commodity', icon: Copy },
  { label: 'Currency', icon: MessageSquareDiff },
  { label: 'IPO', icon: Landmark },
]

const PRICES = {
  IN: [
    { icon: LogIn, title: 'Account Opening', desc: 'Demat, Trading, & Platform Fees', prefix: '₹', value: '0' },
    { icon: CalendarCheck, title: 'AMC', desc: 'Account Maintenance Charges for 1st Year', prefix: '₹', value: '0' },
    { icon: Percent, title: 'Equity Brokerage', desc: '0.25%* or ₹20 whichever is lower', prefix: '₹', value: '20' },
    { icon: SquareCheck, title: 'F&O and Commodity', desc: 'Maximum Brokerage Per Order', prefix: '₹', value: '20' },
  ],
  US: [
    { icon: LogIn, title: 'Account Opening', desc: 'Demat, Trading, & Platform Fees', prefix: '$', value: '0' },
    { icon: CalendarCheck, title: 'AMC', desc: 'Account Maintenance Charges for 1st Year', prefix: '$', value: '0' },
    { icon: SquareCheck, title: 'Tracking Charges', desc: 'Track US Stock Prices', prefix: '$', value: '0' },
    { icon: Percent, title: 'Brokerage*', desc: '0.25% or $0.25 (25 cents) whichever is higher', value: '0.25', suffix: '%' },
  ],
}

const PRIME_POINTS = [
  'India’s First Broker to Offer Research-Backed US Stock Recommendations',
  'Personalised, End-to-End Trade Management Aligned to Your Risk Profile',
  'Access US & Indian Stock Recommendations in One Unified Plan',
  'Unlimited Scientific Recommendations with Real-time Entry-to-Exit Signals',
]

export default function Pricing() {
  const [market, setMarket] = useState('IN')
  const [cat, setCat] = useState('US Stocks')
  const [tip, setTip] = useState(false)

  return (
    <section id="pricing" className="relative overflow-hidden bg-ice pb-20 sm:pb-28">
      {/* Dark-to-light transition band with category strip */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-[80px] bg-[#0b2a9e] rounded-b-[80px]" />
        <div className="relative max-w-[1600px] mx-auto px-4 -mt-[1px] pt-2">
          <div className="mx-auto max-w-[1600px] rounded-[40px] bg-white/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(15,23,42,0.1)] border border-white px-3 sm:px-4 pt-7 pb-4">
            <div className="flex gap-6 overflow-x-auto pb-3 px-1 pt-2 [scrollbar-width:thin] [scrollbar-color:#93a5d8_#e2e8f0]">
              {CATEGORIES.map(({ label, icon: Icon, isNew }) => {
                const on = cat === label
                return (
                  <button
                    key={label}
                    onClick={() => setCat(label)}
                    className={`relative shrink-0 flex items-center gap-3 rounded-full border px-7 py-4 text-[18px] sm:text-[21px] transition ${
                      on ? 'border-blue-400 bg-blue-50 text-[#1E40AF] shadow-[0_6px_16px_rgba(37,99,235,.15)]' : 'border-slate-200 bg-white text-[#1E3A8A] hover:border-blue-300'
                    }`}
                  >
                    <Icon className="w-7 h-7" strokeWidth={1.6} />
                    {label}
                    {isNew && <span className="absolute -top-3 right-0 bg-[#1E3A8A] text-white text-[12px] font-bold px-3 py-0.5 rounded-full">NEW</span>}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[88px]">
        <h2 className="mt-20 sm:mt-28 text-center text-[32px] sm:text-[50px] xl:text-[58px] font-bold text-slate-800">
          <span className="text-[#1E3A8A]">Transparent</span> <span className="text-[#2563EB]">Pricing,</span> No Hidden Charges
        </h2>

        <div className="mt-12 sm:mt-16 text-center"><MarketToggle value={market} onChange={setMarket} /></div>

        <div key={market} className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-7 animate-fadeUp">
          {PRICES[market].map(({ icon: Icon, title, desc, prefix, value, suffix }) => (
            <div key={title} className="rounded-[32px] sm:rounded-[40px] bg-white/70 border border-[#dbe5f7] p-7 sm:p-8 flex flex-col min-h-[310px] sm:min-h-[340px] shadow-[0_10px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_16px_40px_rgba(37,99,235,0.14)] transition min-w-0">
              <div className="flex items-center gap-4">
                <span className="w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] rounded-2xl bg-[#E8EEFC] flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#1E3A8A]" strokeWidth={1.6} />
                </span>
                <h3 className="text-[19px] sm:text-[22px] font-bold text-[#1E3A8A] leading-snug">{title}</h3>
              </div>
              <p className="mt-6 sm:mt-8 text-[17px] sm:text-[18px] text-slate-600 leading-relaxed">{desc}</p>
              <div className="mt-auto pt-8 flex items-end text-[#1E3A8A] tabular">
                {prefix && <span className="text-[24px] sm:text-[28px] font-bold mb-2 mr-0.5">{prefix}</span>}
                <span className="text-[64px] sm:text-[74px] 2xl:text-[84px] font-bold leading-none tracking-tight">{value}</span>
                {suffix && <span className="text-[24px] sm:text-[28px] font-bold mb-2 ml-1">{suffix}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* PRIME banner */}
        <div className="mt-10 rounded-[32px] sm:rounded-[40px] border-2 border-[#1d4ed8]/70 bg-[radial-gradient(80%_120%_at_30%_50%,#0b1d4a_0%,#05070C_70%)] shadow-[0_25px_50px_rgba(37,99,235,0.25)] px-6 sm:px-12 xl:px-16 py-10 sm:py-12 grid grid-cols-1 xl:grid-cols-[auto_1fr] gap-8 xl:gap-16 items-center">
          <div className="flex items-end gap-6 sm:gap-8 flex-wrap xl:flex-nowrap min-w-0">
            <div className="max-w-full">
              <div className="flex items-center justify-between w-full max-w-[290px] gap-4">
                <span className="gold-text text-[32px] sm:text-[38px] font-extrabold tracking-tight">SAMCO</span>
                <Crown className="w-7 h-7 text-amber-300 shrink-0" fill="#FCD34D" />
              </div>
              <div className="gold-text text-[58px] sm:text-[80px] xl:text-[92px] font-extrabold leading-[.9] tracking-tight">PRIME</div>
            </div>
            <div className="relative mb-3">
              <button
                onMouseEnter={() => setTip(true)}
                onMouseLeave={() => setTip(false)}
                onClick={() => setTip((t) => !t)}
                className="flex items-center gap-3 bg-white rounded-xl px-5 py-3 text-[19px] font-bold text-slate-900"
              >
                26 Days Free
                <span className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center"><Info className="w-4 h-4 text-white" /></span>
              </button>
              {tip && (
                <div className="absolute z-10 left-0 top-full mt-2 w-64 rounded-xl bg-white text-slate-700 text-sm p-3 shadow-xl animate-fadeUp">
                  Get 26 days of Samco Prime free on your first subscription. T&amp;C apply.
                </div>
              )}
            </div>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-14 gap-y-8">
            {PRIME_POINTS.map((p) => (
              <li key={p} className="flex gap-4 text-[17px] sm:text-[19px] text-white leading-snug">
                <span className="mt-0.5 w-7 h-7 shrink-0 rounded-md bg-[#3B82F6] flex items-center justify-center"><Check className="w-4 h-4 text-white" strokeWidth={3} /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 text-center">
          <a href="#" className="btn-primary inline-block px-10 py-4 text-[22px] font-bold">Explore Pricing Now</a>
        </div>
      </div>
    </section>
  )
}
