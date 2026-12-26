import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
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
import KycWizardPage from './components/KycWizardPage'

/* Minimal hash router: #/login, #/open-account, and individual KYC pages */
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
  const baseRoute = route.split('?')[0]

  const [kycDraft, setKycDraft] = useState(() => {
    let savedPhone = ''
    try {
      savedPhone = sessionStorage.getItem('samco_kyc_phone') || ''
    } catch {
      savedPhone = ''
    }
    return {
      phone: savedPhone,
      displayName: '',
      email: '',
      otp: '',
      aadhaarNumber: '',
      panNumber: '',
      docs: { aadhaarFront: null, aadhaarBack: null, panFront: null },
      previews: { aadhaarFront: null, aadhaarBack: null, panFront: null },
      selfieDataUrl: null,
      selfieVerified: false,
      submittedResult: null,
    }
  })

  const startKycForPhone = (phone) => {
    try {
      sessionStorage.setItem('samco_kyc_phone', phone)
    } catch {
      /* ignore storage restrictions */
    }
    flushSync(() => {
      setKycDraft({
        phone,
        displayName: '',
        email: '',
        otp: '',
        aadhaarNumber: '',
        panNumber: '',
        docs: { aadhaarFront: null, aadhaarBack: null, panFront: null },
        previews: { aadhaarFront: null, aadhaarBack: null, panFront: null },
        selfieDataUrl: null,
        selfieVerified: false,
        submittedResult: null,
      })
    })
    window.location.hash = `#/kyc/details?phone=${encodeURIComponent(phone)}`
  }

  if (baseRoute === '/login' || baseRoute === '/open-account') {
    return <DematPage onStartKyc={startKycForPhone} />
  }
  if (baseRoute === '/kyc/details') return <KycWizardPage step="details" draft={kycDraft} setDraft={setKycDraft} />
  if (baseRoute === '/kyc/documents') return <KycWizardPage step="documents" draft={kycDraft} setDraft={setKycDraft} />
  if (baseRoute === '/kyc/selfie') return <KycWizardPage step="selfie" draft={kycDraft} setDraft={setKycDraft} />
  if (baseRoute === '/kyc/submitted') return <KycWizardPage step="submitted" draft={kycDraft} setDraft={setKycDraft} />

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
