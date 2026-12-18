import { Phone, SplashScreen, USPicksScreen } from './Phone'

function StoreButton({ store }) {
  return (
    <a
      href="#"
      className="flex items-center gap-4 rounded-xl px-7 py-4 bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] transition"
    >
      {store === 'play' ? (
        <svg viewBox="0 0 48 48" className="w-10 h-10">
          <path fill="#00C3FF" d="M7 5l22 19L7 43c-1-.5-1.5-1.5-1.5-2.8V7.8C5.5 6.5 6 5.5 7 5z" />
          <path fill="#FFD400" d="M29 24l6.5-6.5 6.8 3.9c2 1.2 2 3.9 0 5.2L35.5 30.5z" />
          <path fill="#FF3A44" d="M29 24L7 43c.8.4 1.9.4 3-.2l25.5-12.3z" />
          <path fill="#00F076" d="M29 24L7 5c.8-.4 1.9-.4 3 .2l25.5 12.3z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-9 h-9" fill="#fff">
          <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z" />
        </svg>
      )}
      <span className="flex flex-col leading-tight text-white">
        <span className="text-[16px] font-bold uppercase">Get it on</span>
        <span className="text-[19px] font-bold">{store === 'play' ? 'Google Play' : 'App Store'}</span>
      </span>
    </a>
  )
}

export default function DownloadApp() {
  return (
    <section id="support" className="bg-ice px-4 sm:px-6 md:px-12 xl:px-[88px] pt-10 pb-20 sm:pb-32 overflow-hidden">
      <div className="max-w-[1680px] mx-auto rounded-[32px] sm:rounded-[56px] overflow-hidden bg-[linear-gradient(125deg,#040B24_0%,#091E5E_65%,#0D2D8A_100%)] shadow-[0_30px_60px_rgba(4,11,36,0.25)] grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] relative">
        <div className="absolute right-[10%] top-[20%] max-w-full w-[500px] h-[400px] rounded-full bg-blue-500/30 blur-[120px] pointer-events-none" />
        <div className="relative p-6 sm:p-12 xl:p-[64px] min-w-0">
          <h2 className="text-[32px] sm:text-[48px] xl:text-[58px] font-bold leading-[1.18] text-white">
            Download the Samco App <span className="grad-title">Today!</span>
          </h2>
          <p className="mt-6 sm:mt-8 max-w-[700px] text-[17px] sm:text-[21px] leading-relaxed text-[#CBD5E1]">
            Experience seamless investing and trading at your fingertips. Stay updated, explore expert recommendations, and manage your portfolio anytime, anywhere.
          </p>
          <div className="mt-10 sm:mt-14 flex flex-wrap gap-5 sm:gap-8">
            <StoreButton store="play" />
            <StoreButton store="apple" />
          </div>
        </div>

        <div className="relative h-[480px] xl:h-[580px] hidden lg:block min-w-0">
          <div className="absolute left-[4%] top-[145px] -rotate-[8deg] origin-bottom">
            <Phone scale={0.96} time="11:38"><SplashScreen /></Phone>
          </div>
          <div className="absolute right-[4%] top-[60px] rotate-[6deg] z-10 origin-bottom">
            <Phone scale={0.96}><USPicksScreen showTabBar /></Phone>
          </div>
        </div>
      </div>
    </section>
  )
}
