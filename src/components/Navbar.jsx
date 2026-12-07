import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Logo } from './Shared'

const links = ['Our Research', 'Products', 'Pricing', 'Partners']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Our Research')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'pt-0' : 'pt-3 md:pt-10 px-3 md:px-14'}`}>
      <nav
        className={`mx-auto flex items-center gap-4 lg:gap-8 border border-white/10 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'max-w-none rounded-none bg-[rgba(15,23,42,0.82)] px-5 md:px-11 py-4'
            : 'max-w-[1720px] rounded-[28px] bg-[rgba(15,23,42,0.75)] px-5 md:px-11 py-4 md:py-6'
        }`}
      >
        <div className="shrink-0"><Logo /></div>

        <ul className="hidden xl:flex items-center gap-8 2xl:gap-12 min-[1800px]:gap-14 ml-auto min-[1800px]:ml-24 shrink-0">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setActive(l) }}
                className={`flex items-center gap-1.5 whitespace-nowrap text-[18px] font-semibold transition-colors ${active === l ? 'text-[#60A5FA]' : 'text-white hover:text-[#60A5FA]'}`}
              >
                {active === l && <span className="w-2 h-2 rounded-full bg-[#60A5FA] shadow-[0_0_8px_2px_rgba(96,165,250,.8)]" />}
                {l}
              </a>
            </li>
          ))}
        </ul>

        <label className="hidden min-[1700px]:flex items-center gap-2 w-[312px] shrink-0 border border-white/60 rounded-full px-3.5 py-2.5 text-white/80 focus-within:border-[#60A5FA]">
          <Search className="w-5 h-5" />
          <input placeholder="Search for Stock" className="bg-transparent outline-none text-[18px] placeholder:text-white/70 w-full text-white" />
        </label>

        <div className="flex items-center gap-3 ml-auto xl:ml-6 shrink-0">
          <a href="#/open-account" className="btn-primary hidden sm:inline-block whitespace-nowrap px-5 py-2.5 text-[17px] bg-[#2563EB]">Open Demat Account</a>
          <a href="#/login" className="btn-primary whitespace-nowrap px-5 py-2.5 text-[17px] ring-1 ring-white/20">Login</a>
          <button aria-label="Menu" onClick={() => setOpen(true)} className="ml-3 lg:ml-6 2xl:ml-10 text-white shrink-0">
            <svg viewBox="0 0 32 24" className="w-8 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M2 2h28M8 12h22M2 22h28" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Drawer */}
      <div className={`fixed inset-0 z-50 overflow-hidden transition ${open ? 'visible' : 'invisible'}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/50 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute right-0 top-0 h-full w-[300px] bg-[#0B1230] text-white p-6 transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <button onClick={() => setOpen(false)} className="ml-auto block" aria-label="Close"><X /></button>
          <label className="mt-6 flex items-center gap-2 border border-white/40 rounded-full px-3 py-2">
            <Search className="w-4 h-4" /><input placeholder="Search for Stock" className="bg-transparent outline-none text-sm w-full" />
          </label>
          <ul className="mt-6 space-y-4 text-lg font-semibold">
            {links.concat(['Open Demat Account', 'Support', 'Contact Us']).map((l) => (
              <li key={l}><a href={l === 'Open Demat Account' ? '#/open-account' : '#'} onClick={() => setOpen(false)} className="hover:text-[#60A5FA]">{l}</a></li>
            ))}
          </ul>
        </aside>
      </div>
    </header>
  )
}
