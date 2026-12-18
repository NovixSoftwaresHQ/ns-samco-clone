import { useEffect, useRef, useState } from 'react'
import { Stars, Avatar } from './Shared'

const REVIEWS = [
  { name: 'Hiya', rating: 4.5, text: 'I’ve tried several trading apps, but Samco stands out with its seamless experience and trustworthy market updates. It really helped me trade with confidence.' },
  { name: 'Gaurav Varma', rating: 4.5, text: 'A go-to trading app for staying informed. The real-time news alerts from Samco have been a game-changer for how I track and respond to market developments.' },
  { name: 'Chandan Singh', rating: 4.5, text: 'A trustworthy share market app that delivers accurate real-time market data. Samco’s updates help me understand market trends and make better trading decisions.' },
  { name: 'Kusum', rating: 4, text: 'Best stock market app that’s helped me stay on top of the market. The real-time info and alerts make it easier to make investment decisions.' },
  { name: 'Rohan Dongare', rating: 4.5, text: 'A beginner-friendly app for investing. I’ve used several platforms, but Samco gives the most clean and easy-to-use coverage of equity, F&O and currency options. It’s fast and I feel much more confident.' },
]

export default function Testimonials() {
  const track = useRef(null)
  const [paused, setPaused] = useState(false)

  // Gentle auto-scroll marquee; pauses on hover
  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf
    const step = () => {
      if (!paused) {
        el.scrollLeft += 0.6
        if (el.scrollLeft >= el.scrollWidth / 2) el.scrollLeft -= el.scrollWidth / 2
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [paused])

  const list = [...REVIEWS, ...REVIEWS]

  return (
    <section className="bg-[linear-gradient(180deg,#040A1E_0%,#06104a_45%,#0A2472_100%)] py-24 overflow-hidden">
      <header className="text-center px-5">
        <h2 className="text-[38px] sm:text-[60px] font-bold grad-title">What our client says</h2>
        <p className="mt-6 text-[18px] sm:text-[27px] text-[#CBD5E1] tracking-tight">More than 500k+ users love their financial journey</p>
      </header>

      <div className="relative mt-16">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#06104a] to-transparent" />
        <div
          ref={track}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="flex gap-11 overflow-x-auto no-scrollbar px-6"
        >
          {list.map((r, i) => (
            <figure key={i} className="shrink-0 w-[290px] sm:w-[390px] min-h-[420px] sm:min-h-[490px] rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#1b2f78]/80 to-[#132A6E]/60 border border-white/10 p-6 sm:p-7 flex flex-col">
              <Stars rating={r.rating} />
              <blockquote className="mt-6 sm:mt-7 text-[17px] sm:text-[20px] leading-[1.75] text-white/95">{r.text}</blockquote>
              <figcaption className="mt-auto pt-6 flex items-center gap-4 text-white text-[20px] sm:text-[22px] font-semibold">
                <Avatar i={i} size={50} className="ring-2 ring-white/80 shrink-0" />
                {r.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
