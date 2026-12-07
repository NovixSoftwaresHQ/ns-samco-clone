import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TopRecommendations from './components/TopRecommendations'
import InvestingEasy from './components/InvestingEasy'
import WhySamco from './components/WhySamco'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Headlines from './components/Headlines'
import DownloadApp from './components/DownloadApp'
import Footer from './components/Footer'
import DematPage from './components/DematPage'

/* Minimal hash router: #/login and #/open-account show the account page */
function useRoute() {
  const get = () => window.location.hash.replace(/^#/, '') || '/'
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => {
      setRoute(get())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export default function App() {
  const route = useRoute()

  if (route === '/login' || route === '/open-account') return <DematPage />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TopRecommendations />
        <InvestingEasy />
        <WhySamco />
        <Pricing />
        <Testimonials />
        <Headlines />
        <DownloadApp />
      </main>
      <Footer />
    </>
  )
}
