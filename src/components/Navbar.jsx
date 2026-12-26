import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Logo } from './Shared'

const NAV_ITEMS = [
  { label: 'Our Research', targetId: 'research' },
  { label: 'Products', targetId: 'products' },
  { label: 'Pricing', targetId: 'pricing' },
  { label: 'Partners', targetId: 'partners' },
]

const DRAWER_ITEMS = [
  { label: 'Our Research', targetId: 'research' },
  { label: 'Products', targetId: 'products' },
  { label: 'Pricing', targetId: 'pricing' },
  { label: 'Partners', targetId: 'partners' },
  { label: 'Open Demat Account', hash: '#/open-account' },
  { label: 'Support', targetId: 'support' },
  { label: 'Contact Us', targetId: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Our Research')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (label, targetId) => {
    setActive(label)
    setOpen(false)
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!search.trim()) return
    setOpen(false)
    window.location.hash = '#/login'
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'pt-0' : 'pt-3 md:pt-10 px-3 md:px-14'}`}>
      <nav
        className={`mx-auto flex items-center gap-2 sm:gap-4 lg:gap-8 border border-white/10 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'max-w-none rounded-none bg-[rgba(15,23,42,0.82)] px-4 sm:px-5 md:px-11 py-3.5 md:py-4'
            : 'max-w-[1720px] rounded-[22px] md:rounded-[28px] bg-[rgba(15,23,42,0.75)] px-4 sm:px-5 md:px-11 py-3.5 md:py-6'
        }`}
      >
        <div className="shrink-0 scale-90 sm:scale-100 origin-left"><Logo /></div>

        <ul className="hidden xl:flex items-center gap-8 2xl:gap-12 min-[1800px]:gap-14 ml-auto min-[1800px]:ml-24 shrink-0">
          {NAV_ITEMS.map(({ label, targetId }) => (
            <li key={label}>
              <a
                href={`#${targetId}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(label, targetId)
                }}
                className={`flex items-center gap-1.5 whitespace-nowrap text-[18px] font-semibold transition-colors ${active === label ? 'text-[#60A5FA]' : 'text-white hover:text-[#60A5FA]'}`}
              >
                {active === label && <span className="w-2 h-2 rounded-full bg-[#60A5FA] shadow-[0_0_8px_2px_rgba(96,165,250,.8)]" />}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <form action="javascript:void(0)" noValidate onSubmit={handleSearch} className="hidden min-[1700px]:flex items-center gap-2 w-[312px] shrink-0 border border-white/60 rounded-full px-3.5 py-2.5 text-white/80 focus-within:border-[#60A5FA]">
          <Search className="w-5 h-5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for Stock"
            className="bg-transparent outline-none text-[18px] placeholder:text-white/70 w-full text-white"
          />
        </form>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto xl:ml-6 shrink-0">
          <a href="#/open-account" className="btn-primary hidden sm:inline-block whitespace-nowrap px-4 md:px-5 py-2 md:py-2.5 text-[15px] md:text-[17px] bg-[#2563EB]">
            Open Demat Account
          </a>
          <a href="#/login" className="btn-primary whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 text-[14px] sm:text-[17px] ring-1 ring-white/20">
            Login
          </a>
          <button aria-label="Menu" onClick={() => setOpen(true)} className="ml-1 sm:ml-3 lg:ml-6 text-white shrink-0 p-1">
            <svg viewBox="0 0 32 24" className="w-7 h-5 sm:w-8 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M2 2h28M8 12h22M2 22h28" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Drawer */}
      <div className={`fixed inset-0 z-50 overflow-hidden transition ${open ? 'visible' : 'invisible'}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/50 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute right-0 top-0 h-full w-[min(300px,85vw)] bg-[#0B1230] text-white p-6 transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <button onClick={() => setOpen(false)} className="ml-auto block" aria-label="Close"><X /></button>
          <form action="javascript:void(0)" noValidate onSubmit={handleSearch} className="mt-6 flex items-center gap-2 border border-white/40 rounded-full px-3 py-2">
            <Search className="w-4 h-4" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for Stock"
              className="bg-transparent outline-none text-sm w-full"
            />
          </form>
          <ul className="mt-6 space-y-4 text-lg font-semibold">
            {DRAWER_ITEMS.map((item) => (
              <li key={item.label}>
                {item.hash ? (
                  <a
                    href={item.hash}
                    onClick={() => setOpen(false)}
                    className="block py-0.5 hover:text-[#60A5FA]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.label, item.targetId)}
                    className={`block w-full text-left py-0.5 transition-colors ${active === item.label ? 'text-[#60A5FA]' : 'text-white hover:text-[#60A5FA]'}`}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-white/15 sm:hidden space-y-3">
            <a href="#/open-account" onClick={() => setOpen(false)} className="btn-primary block w-full py-2.5 text-center text-sm">
              Open Demat Account
            </a>
          </div>
        </aside>
      </div>
    </header>
  )
}
