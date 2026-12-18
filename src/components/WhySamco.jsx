import { Layers, Lightbulb, BadgeCheck, BellRing, Pointer, CheckCheck, UserRoundCog, ListTree } from 'lucide-react'
import { Phone, USPicksScreen, IndianScreen, useResponsiveScale } from './Phone'

const US_FEATURES = [
  { icon: Layers, title: 'Expert US Stock Picks', points: ['Research-backed US stock recommendations', 'Discover short & long-term opportunities', 'Make confident decisions with expert insights'] },
  { icon: Lightbulb, title: '7000+ US Stocks & ETFs', points: ['Access 7,000+ US stocks and ETFs', 'Build a diversified global portfolio', 'Invest across leading global sectors'] },
  { icon: BadgeCheck, title: 'Fractional Share Buying', points: ['Buy fractional shares of US stocks', 'Start investing with smaller amounts'] },
  { icon: BellRing, title: 'Single Platform Advantage', points: ['Trade US and Indian markets in one app', 'Manage your global portfolio easily'] },
]

const IN_FEATURES = [
  { icon: Pointer, title: 'Expert Stock Picks', points: ['Research-backed stock and derivatives recommendations', 'Discover short & long-term market opportunities', 'Make confident decisions with expert insights'] },
  { icon: CheckCheck, title: 'Recommendations for Every Style', points: ['Personalized picks for traders and long-term investors', 'Ideas across equity, options, futures & ETFs', 'Find opportunities that match your investment style'] },
  { icon: UserRoundCog, title: 'For Traders & Investors', points: ['Intraday, options, and futures trading ideas for active traders', 'Long-term stock insights for portfolio building', 'Build a diversified portfolio with expert research'] },
  { icon: ListTree, title: 'Smart Diversification', points: ['ETF insights to diversify your portfolio', 'Spread risk across sectors and market themes', 'Create a stronger, more balanced portfolio'] },
]

function FeatureCard({ icon: Icon, title, points }) {
  return (
    <div className="group glass-dark rounded-[22px] p-5 sm:p-6 bg-gradient-to-b from-white/[0.07] to-white/[0.02] hover:border-white/30 hover:-translate-y-1 transition duration-300">
      <div className="flex items-center gap-4">
        <span className="w-[58px] h-[58px] shrink-0 rounded-lg border border-white/20 flex items-center justify-center">
          <Icon className="w-7 h-7 text-white" strokeWidth={1.6} />
        </span>
        <h4 className="text-[20px] sm:text-[24px] font-semibold text-white">{title}</h4>
      </div>
      <ul className="mt-5 space-y-3.5">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[16px] sm:text-[19px] text-white/90 leading-snug">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />{p}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Block({ title, desc, features, phone, reverse }) {
  return (
    <div className={`grid grid-cols-1 gap-10 lg:gap-12 items-center ${reverse ? 'lg:grid-cols-[minmax(0,6.2fr)_minmax(0,3.8fr)]' : 'lg:grid-cols-[minmax(0,3.8fr)_minmax(0,6.2fr)]'}`}>
      <div className={`flex justify-center relative min-w-0 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="absolute max-w-full w-[420px] h-[420px] rounded-full bg-blue-600/30 blur-[100px] pointer-events-none" />
        <div className="relative max-w-full">{phone}</div>
      </div>
      <div className={`min-w-0 ${reverse ? 'lg:order-1' : ''}`}>
        <h3 className="text-[28px] sm:text-[38px] font-bold text-white">{title}</h3>
        <p className="mt-4 sm:mt-5 text-[16px] sm:text-[20px] leading-[1.7] text-white/85">{desc}</p>
        <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 gap-6 xl:gap-8">
          {features.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>
    </div>
  )
}

export default function WhySamco() {
  const scale = useResponsiveScale(1.06, 0.9, 1280)
  return (
    <section id="partners" className="relative overflow-hidden bg-[radial-gradient(60%_40%_at_20%_45%,#0b2bb3_0%,transparent_70%),linear-gradient(180deg,#03091E_0%,#061444_40%,#081B54_70%,#0b2a9e_100%)] pt-20 sm:pt-28 pb-16">
      {/* decorative ring */}
      <svg className="absolute right-0 top-0 w-40 h-64 text-blue-500/60 pointer-events-none" viewBox="0 0 100 160" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M100 10c-40 0-60 30-40 60s40 40 10 70H50" />
      </svg>

      <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[88px]">
        <header className="text-center">
          <h2 className="text-[36px] sm:text-[54px] xl:text-[60px] font-bold grad-title">Why Samco?</h2>
          <p className="mt-5 sm:mt-6 text-[17px] sm:text-[22px] xl:text-[26px] text-[#CBD5E1] tracking-tight">Trade US &amp; Indian Stocks with an All-in-One Stock Recommendation App</p>
        </header>

        <div className="mt-16 sm:mt-24 space-y-20 sm:space-y-28">
          <Block
            title="US Stocks Recommendations"
            desc="India's first stock broker to offer scientific US stock recommendations, powered by strong research and data-driven insights to help you invest in the US market with confidence."
            features={US_FEATURES}
            phone={<Phone scale={scale}><USPicksScreen /></Phone>}
          />
          <Block
            reverse
            title="Indian Stock Recommendations"
            desc="Get expert Indian stock ideas backed by deep research and data-driven insights to help you trade and invest with confidence."
            features={IN_FEATURES}
            phone={<Phone scale={scale} time="11:21"><IndianScreen /></Phone>}
          />
        </div>
      </div>
    </section>
  )
}
