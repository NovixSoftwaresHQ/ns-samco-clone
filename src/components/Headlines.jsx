import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ArrowBtn, Avatar } from './Shared'

const NEWS = [
  { src: 'mc', title: 'Muted markets, hidden tailwinds: Why H2FY26 could spark a surprise equity revival...', date: '20 Sept 2025' },
  { src: 'mc', title: 'AI Frenzy: Great innovations do not always translate into great investments...', date: '13 Sep 2025' },
  { src: 'mc', title: 'GST 2.0: A long-awaited reset, but more fixes are needed...', date: '7 Sept 2025' },
  { src: 'et', title: 'Rising beyond gold’s shadow: Silver as a strategic metal of the future...', date: '1 Sept 2025' },
  { src: 'et', title: 'Why disciplined SIP investors win across market cycles...', date: '24 Aug 2025' },
  { src: 'mc', title: 'Small caps after the rally: Where do the opportunities lie now?...', date: '16 Aug 2025' },
  { src: 'mc', title: 'Global rate cuts and what they mean for Indian equities...', date: '8 Aug 2025' },
  { src: 'et', title: 'Decoding the defence sector rerating: Hype or long-term story?...', date: '30 Jul 2025' },
]

function SourceLogo({ src }) {
  if (src === 'mc')
    return (
      <span className="inline-flex text-[20px] font-bold leading-none">
        <span className="bg-[#3fa535] text-white px-1.5 py-1">money</span>
        <span className="bg-[#0b5fa5] text-white px-1.5 py-1">control</span>
      </span>
    )
  return <span className="text-[21px] font-serif tracking-tight text-slate-900" style={{ fontVariant: 'small-caps' }}>The Economic Times</span>
}

export default function Headlines() {
  const perPage = 4
  const pages = Math.ceil(NEWS.length / perPage)
  const [page, setPage] = useState(0)

  return (
    <section className="bg-ice pt-24 pb-16">
      <h2 className="text-center text-[38px] sm:text-[56px] font-bold text-slate-800 px-5">
        <span className="text-[#2563EB]">Samco</span> Making Headlines
      </h2>

      <div className="relative max-w-[1660px] mx-auto mt-12 px-4 sm:px-14 xl:px-[88px]">
        <ArrowBtn dir="left" onClick={() => setPage((p) => (p - 1 + pages) % pages)} className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10" />
        <div className="overflow-hidden">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${page * 100}%)` }}>
            {Array.from({ length: pages }).map((_, pi) => (
              <div key={pi} className="w-full shrink-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8 px-2 py-2">
                {NEWS.slice(pi * perPage, pi * perPage + perPage).map((n) => (
                  <a key={n.title} href="#" className="group rounded-[28px] sm:rounded-[32px] bg-white border border-slate-100 p-6 min-h-[260px] sm:min-h-[288px] flex flex-col shadow-[0_6px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_30px_rgba(37,99,235,0.12)] transition min-w-0">
                    <div className="h-9 flex items-center"><SourceLogo src={n.src} /></div>
                    <p className="mt-5 text-[18px] sm:text-[20px] leading-[1.6] text-slate-800 group-hover:text-blue-700 transition-colors">{n.title}</p>
                    <span className="mt-auto pt-6 text-[15px] text-slate-500">{n.date}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <ArrowBtn dir="right" onClick={() => setPage((p) => (p + 1) % pages)} className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10" />
      </div>

      <div className="mt-12 flex justify-center gap-2">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} aria-label={`Page ${i + 1}`} onClick={() => setPage(i)} className={`h-2.5 rounded-full transition-all ${page === i ? 'w-7 bg-[#1E40AF]' : 'w-2.5 bg-blue-200'}`} />
        ))}
      </div>

      {/* Community banner */}
      <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[88px] mt-16 sm:mt-20">
        <div className="rounded-[32px] sm:rounded-[44px] bg-[linear-gradient(90deg,#DCE7FE_0%,#C7D9FD_100%)] shadow-[0_20px_40px_rgba(37,99,235,0.12)] border border-white px-6 sm:px-12 py-8 sm:py-9 flex flex-col lg:flex-row gap-8 lg:items-center justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-3 rounded-full bg-white/60 border border-slate-300 px-4 sm:px-5 py-2 text-[15px] sm:text-[18px] font-medium text-[#1E40AF]">
              <span className="w-3 h-3 rounded-full bg-green-500" /> Official Community
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-5">
              <h3 className="text-[30px] sm:text-[46px] xl:text-[52px] font-bold text-slate-800 leading-tight">
                Join Our <span className="text-[#1D4ED8]">Samco Community</span>
              </h3>
              <span className="rounded-full bg-white border border-blue-400 px-4 sm:px-5 py-2 text-[15px] sm:text-[18px] font-semibold text-[#1E40AF]">500+ Members</span>
            </div>
            <p className="mt-4 max-w-[880px] text-[17px] sm:text-[20px] leading-relaxed text-slate-700">
              Be a part of a vibrant community where people live the markets! Engage with like-minded users and request features that you want
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-8 shrink-0">
            <div className="flex -space-x-3">
              {[3, 4, 1, 0].map((i) => <Avatar key={i} i={i} size={78} className="ring-4 ring-white/90 sm:w-[92px] sm:h-[92px]" />)}
            </div>
            <a href="#/open-account" className="btn-primary inline-flex items-center gap-3 px-8 sm:px-11 py-3.5 sm:py-4 text-[18px] sm:text-[21px] font-bold">
              Join Now <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
