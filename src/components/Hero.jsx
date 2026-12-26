import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Phone, HeroBackScreen, HeroFrontScreen, MarketPill, useResponsiveScale } from './Phone'

function Starfield() {
  const stars = useMemo(() => {
    let s = 11
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: 70 }, () => ({ x: r() * 100, y: r() * 100, d: r() * 3, size: r() > 0.85 ? 3 : 2 }))
  }, [])
  const handleHeroSubmit = (e) => {
    if (e?.preventDefault) e.preventDefault()
    if (valid) {
      setSent(true)
      window.location.hash = `#/login?phone=${phone}`
    }
  }

  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map((st, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-blue-200 animate-twinkle"
          style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.size, height: st.size, animationDelay: `${st.d}s` }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(false)
  const valid = /^[6-9]\d{9}$/.test(phone)
  const ps = useResponsiveScale(1.12, 0.9, 1440)

  const handleHeroSubmit = (e) => {
    if (e?.preventDefault) e.preventDefault()
    if (valid) {
      setSent(true)
      window.location.hash = `#/login?phone=${phone}`
    }
  }

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#040A1E_0%,#0B1A55_45%,#0D256E_80%,#2B3F9B_100%)] pt-32 sm:pt-36 md:pt-48 pb-24">
      <Starfield />
      <div className="relative max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[88px] grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14 items-center">
        {/* Left */}
        <div className="text-white min-w-0">
          <span className="inline-block rounded-full bg-white/[0.08] border border-white/15 px-4 sm:px-5 py-2.5 sm:py-3 text-[15px] sm:text-[18px] font-semibold">One App, Multiple Markets</span>
          <h1 className="mt-7 sm:mt-8 text-[34px] sm:text-[48px] xl:text-[56px] 2xl:text-[64px] font-bold leading-[1.2]">
            <span className="bg-gradient-to-r from-white via-[#c9d8ff] to-[#8ea2ff] bg-clip-text text-transparent">
              Invest in Indian &amp; US Markets with Scientific Recommendations
            </span>
          </h1>
          <p className="mt-8 sm:mt-10 text-[18px] sm:text-[22px] xl:text-[26px] text-[#CBD5E1] tracking-tight">US Stocks, Indian Stocks, Mutual Funds, ETFs, IPOs.</p>

          <form
            action="javascript:void(0)"
            noValidate
            onSubmit={handleHeroSubmit}
            className="mt-10 sm:mt-12 flex items-center max-w-[575px] rounded-full bg-[#1a2c7a]/70 border border-white/20 p-1.5 sm:p-2"
          >
            <span className="w-[62px] sm:w-[74px] h-[50px] sm:h-[58px] shrink-0 rounded-full bg-[#14215a] border border-white/10 flex items-center justify-center text-[17px] sm:text-[20px] font-semibold">+91</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '')
                const ten = digits.length >= 12 && digits.startsWith('91') ? digits.slice(2, 12) : digits.slice(0, 10)
                setPhone(ten)
                setSent(false)
              }}
              placeholder="Enter Mobile No"
              inputMode="numeric"
              autoComplete="tel-national"
              className="flex-1 min-w-0 bg-transparent outline-none px-3 sm:px-4 text-[17px] sm:text-[20px] md:text-[23px] placeholder:text-white/60 tabular"
            />
            <button type="button" onClick={handleHeroSubmit} aria-label="Submit" className="btn-primary w-[56px] sm:w-[110px] h-[50px] sm:h-[58px] flex items-center justify-center shrink-0 touch-manipulation">
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          <p className="mt-4 text-[13px] md:text-[17px] text-[#CBD5E1] tracking-tight">
            {sent ? <span className="text-emerald-400">Thanks! We'll send an OTP to +91 {phone}.</span> : phone && !valid ? <span className="text-amber-300">Please enter a valid 10-digit mobile number.</span> : (
              <>By proceeding, you agree to our <button type="button" onClick={(e) => e.preventDefault()} className="hover:underline text-white">Privacy Policy</button> and <button type="button" onClick={(e) => e.preventDefault()} className="hover:underline text-white">Terms and Conditions</button>.</>
            )}
          </p>

          <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-5 sm:gap-6 text-[15px] md:text-[19px] text-[#CBD5E1]">
            <span className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="#3B82F6" /><path d="M8 12l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
              Trusted by 5.5 Lakh+ Investors
            </span>
            <span className="hidden sm:block w-px h-5 bg-white/40" />
            <span className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" fill="#FBBF24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
              Rated 4.5/5 by 1M+ users
            </span>
          </div>
        </div>

        {/* Right: phones */}
        <div className="relative h-[560px] xl:h-[680px] hidden lg:block min-w-0">
          <div className="absolute left-[4%] xl:left-[8%] top-0">
            <Phone scale={ps} time="2:53"><HeroBackScreen /></Phone>
          </div>
          <div className="absolute right-[2%] xl:right-[4%] top-[84px] z-10">
            <Phone scale={ps} time="10:55"><HeroFrontScreen /></Phone>
          </div>
          <MarketPill flag="US" title="US Stock Market" time="Night - 8:00 PM" className="absolute left-0 top-[440px] xl:top-[455px] z-20" />
          <MarketPill flag="IN" title="Indian Stock Market" time="Day - 9:15 AM" className="absolute right-0 top-[155px] z-20" />
        </div>
      </div>
    </section>
  )
}
