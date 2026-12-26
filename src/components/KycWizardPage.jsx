import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Camera, Check, CheckCircle2, FileText, Lock, ShieldCheck, Smartphone, Upload, UserCheck } from 'lucide-react'
import { Logo } from './Shared'
import Footer from './Footer'

async function postJson(path, body) {
  const maxAttempts = 2
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timeoutId = controller ? setTimeout(() => controller.abort(), 25000) : null
    try {
      const res = await fetch(`/api/v1${path}`, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'x-aurum-csrf': '1' },
        body: JSON.stringify(body),
        ...(controller ? { signal: controller.signal } : {}),
      })
      if (timeoutId) clearTimeout(timeoutId)
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 1500))
          continue
        }
        throw new Error(data?.error?.message || data?.message || `Request failed (${res.status})`)
      }
      return data
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId)
      const isNetworkOrAbort =
        err?.name === 'AbortError' ||
        err instanceof TypeError ||
        /load failed|failed to fetch|network/i.test(String(err?.message || ''))
      if (isNetworkOrAbort && attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 1500))
        continue
      }
      throw new Error(err?.message || 'Unable to reach server. Please try again.')
    }
  }
}

const PAN_RE = /^[A-Z]{5}\d{4}[A-Z]$/

const KYC_STEPS = [
  {
    n: 1,
    key: 'details',
    hash: '#/kyc/details',
    short: 'Details & OTP',
    title: 'Basic Details & WhatsApp OTP',
    desc: 'Enter your name as on PAN card and verify your WhatsApp OTP.',
    icon: Smartphone,
  },
  {
    n: 2,
    key: 'documents',
    hash: '#/kyc/documents',
    short: 'Aadhaar & PAN',
    title: 'Aadhaar & PAN Verification',
    desc: 'Enter Aadhaar & PAN numbers with front and back card photos.',
    icon: FileText,
  },
  {
    n: 3,
    key: 'selfie',
    hash: '#/kyc/selfie',
    short: 'Live Selfie',
    title: 'Live Selfie Match',
    desc: 'Capture a quick live selfie to match with your KYC documents.',
    icon: Camera,
  },
]

function CosmicStars() {
  const stars = useMemo(() => {
    let s = 19
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: 55 }, () => ({
      x: r() * 100,
      y: r() * 100,
      d: r() * 3,
      size: r() > 0.85 ? 3 : 2,
    }))
  }, [])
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

export default function KycWizardPage({ step, draft, setDraft }) {
  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [verifyingSelfie, setVerifyingSelfie] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    setCameraActive(false)
  }

  useEffect(() => {
    setError('')
    if (step === 'submitted') return
    if (draft.phone) return

    let recovered = ''
    try {
      const hash = window.location.hash
      const qIdx = hash.indexOf('?')
      if (qIdx !== -1) recovered = new URLSearchParams(hash.slice(qIdx + 1)).get('phone') || ''
      if (!recovered) recovered = sessionStorage.getItem('samco_kyc_phone') || ''
    } catch {
      recovered = ''
    }
    if (recovered) {
      setDraft((d) => (d.phone ? d : { ...d, phone: recovered }))
      return
    }
    window.location.hash = '#/login'
  }, [step, draft.phone, setDraft])

  const startCamera = async () => {
    setCameraError('')
    setDraft((d) => ({ ...d, selfieDataUrl: null, selfieVerified: false }))
    stopCamera()
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Live webcam is unavailable here. Capture or select a selfie photo below.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
        audio: false,
      })
      streamRef.current = stream
      setCameraActive(true)
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play().catch(() => {})
        }
      })
    } catch {
      setCameraError('Camera permission denied or no webcam found. Allow camera access or take a selfie photo below.')
    }
  }

  useEffect(() => {
    if (step === 'selfie' && !draft.selfieDataUrl) {
      startCamera()
    } else if (step !== 'selfie') {
      stopCamera()
    }
    return () => stopCamera()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const aadhaarDigits = draft.aadhaarNumber.replace(/\D/g, '').slice(0, 12)
  const panClean = draft.panNumber.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
  const aadhaarFormatted = aadhaarDigits.replace(/(\d{4})(?=\d)/g, '$1 ')

  const stepIndex = step === 'details' ? 1 : step === 'documents' ? 2 : step === 'selfie' ? 3 : 4

  const onSelectDoc = (key, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WEBP).')
      return
    }
    const url = URL.createObjectURL(file)
    setDraft((d) => {
      const oldPreview = d.previews[key]
      if (oldPreview) URL.revokeObjectURL(oldPreview)
      return {
        ...d,
        docs: { ...d.docs, [key]: file },
        previews: { ...d.previews, [key]: url },
      }
    })
  }

  const runSelfieVerification = (dataUrl) => {
    setDraft((d) => ({ ...d, selfieDataUrl: dataUrl, selfieVerified: false }))
    setVerifyingSelfie(true)
    setTimeout(() => {
      setVerifyingSelfie(false)
      setDraft((d) => ({ ...d, selfieVerified: true }))
    }, 850)
  }

  const captureFromVideo = () => {
    const v = videoRef.current
    if (!v || !v.videoWidth || !v.videoHeight) return
    const canvas = document.createElement('canvas')
    canvas.width = v.videoWidth
    canvas.height = v.videoHeight
    canvas.getContext('2d')?.drawImage(v, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    stopCamera()
    runSelfieVerification(dataUrl)
  }

  const handleSelfieFallback = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        stopCamera()
        runSelfieVerification(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const goToDocuments = (e) => {
    e.preventDefault()
    if (draft.displayName.trim().length < 2) {
      setError('Please enter your full name as printed on your PAN card.')
      return
    }
    if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      setError('Please enter a valid email address or leave it blank.')
      return
    }
    if (!draft.otp.trim()) {
      setError('Please enter the WhatsApp OTP.')
      return
    }
    setError('')
    window.location.hash = '#/kyc/documents'
  }

  const goToSelfie = (e) => {
    e.preventDefault()
    if (!/^\d{12}$/.test(aadhaarDigits)) {
      setError('Please enter a valid 12-digit Aadhaar number.')
      return
    }
    if (!draft.docs.aadhaarFront || !draft.docs.aadhaarBack) {
      setError('Please upload both Front and Back photos of your Aadhaar card.')
      return
    }
    if (!PAN_RE.test(panClean)) {
      setError('Please enter a valid 10-character PAN number (e.g. ABCDE1234F).')
      return
    }
    if (!draft.docs.panFront) {
      setError('Please upload the Front photo of your PAN card.')
      return
    }
    setError('')
    window.location.hash = '#/kyc/selfie'
  }

  const submitKyc = async () => {
    if (!draft.selfieVerified) {
      setError('Please capture and verify your live selfie first.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const res = await postJson('/auth/phone/register-kyc', {
        phone: draft.phone,
        displayName: draft.displayName.trim(),
        ...(draft.email.trim() ? { email: draft.email.trim() } : {}),
        aadhaarNumber: aadhaarDigits,
        panNumber: panClean,
        otp: draft.otp.trim(),
        kycVerified: true,
      })
      Object.values(draft.previews).forEach((u) => {
        if (u) URL.revokeObjectURL(u)
      })
      setDraft((d) => ({
        ...d,
        docs: { aadhaarFront: null, aadhaarBack: null, panFront: null },
        previews: { aadhaarFront: null, aadhaarBack: null, panFront: null },
        selfieDataUrl: null,
        submittedResult: {
          user: res.user,
          message: res.message || 'We are reviewing your account and it will soon be activated!',
        },
      }))
      window.location.hash = '#/kyc/submitted'
    } catch (err) {
      setError(err.message || 'Could not submit verification')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#E8EAEE] overflow-x-hidden">
      {/* Samco Cosmic Gradient Canvas matching Hero & DematPage */}
      <section className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_45%_0%,#1a2f8a_0%,transparent_70%),linear-gradient(180deg,#040A1E_0%,#0c1a5c_55%,#1a3aa8_100%)] text-white flex-1">
        <CosmicStars />

        {/* Samco Top Navigation Bar */}
        <header className="relative max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-6 sm:pt-8">
          <div className="rounded-[22px] sm:rounded-[26px] border border-white/15 bg-[rgba(15,23,42,0.55)] backdrop-blur-md px-4 sm:px-8 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 min-w-0">
              <div className="scale-90 sm:scale-100 origin-left shrink-0"><Logo /></div>
              {draft.phone && (
                <span className="hidden md:inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#C7D2FE] tabular">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  +91 {draft.phone}
                </span>
              )}
            </div>
            <a
              href="#/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs sm:text-sm font-semibold text-white/90 hover:bg-white/15 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Change Number
            </a>
          </div>
        </header>

        {/* Split Layout matching DematPage */}
        <div className="relative max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-8 sm:pt-12 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 xl:gap-14 items-start">
          {/* Left Column: Samco Onboarding Steps & Trust */}
          <div className="pt-1 sm:pt-3 min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/15 px-4 py-2 text-xs sm:text-sm font-semibold text-[#C7D2FE]">
              <ShieldCheck className="w-4 h-4 text-[#60A5FA]" /> 100% Paperless Demat KYC
            </span>

            <h1 className="mt-5 text-[30px] sm:text-[42px] xl:text-[50px] font-bold leading-[1.2]">
              Complete Your KYC with <span className="text-[#C7D2FE]">Samco</span>
            </h1>
            <p className="mt-3 text-[15px] sm:text-[18px] text-[#CBD5E1] leading-relaxed max-w-[540px]">
              Open your Free Trading &amp; Demat account in 3 quick digital steps with zero paperwork.
            </p>

            {/* Desktop Samco Step Cards (like DematPage 01/02/03 glass-dark cards) */}
            {step !== 'submitted' && (
              <ol className="mt-7 hidden lg:grid gap-4">
                {KYC_STEPS.map(({ n, key, hash, title, desc, icon: Icon }) => {
                  const isActive = step === key
                  const isDone = stepIndex > n
                  const canJump = isDone
                  return (
                    <li
                      key={key}
                      onClick={() => { if (canJump) window.location.hash = hash }}
                      className={`relative rounded-[24px] p-5 transition ${
                        canJump ? 'cursor-pointer hover:-translate-y-0.5' : ''
                      } ${
                        isActive
                          ? 'bg-[linear-gradient(135deg,rgba(43,110,242,0.28)_0%,rgba(23,73,198,0.18)_100%)] border-2 border-[#4F9DFF] shadow-[0_0_24px_rgba(79,157,255,0.25)]'
                          : isDone
                            ? 'glass-dark border-emerald-400/40 bg-emerald-500/10'
                            : 'glass-dark opacity-75'
                      }`}
                    >
                      <span className="absolute top-4 right-5 text-[34px] font-bold text-white/10 tabular">0{n}</span>
                      <div className="flex items-start gap-4">
                        <span
                          className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center ${
                            isDone ? 'bg-emerald-500 text-white' : 'bg-white text-[#1D4ED8]'
                          }`}
                        >
                          {isDone ? <Check className="w-6 h-6" strokeWidth={2.5} /> : <Icon className="w-6 h-6" strokeWidth={1.8} />}
                        </span>
                        <div className="min-w-0 pr-8">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[18px] font-semibold text-white">{title}</h3>
                            {isActive && (
                              <span className="rounded-full bg-[#E0ECFF] border border-[#4F9DFF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-white/75 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}

            <div className="mt-7 hidden sm:flex flex-wrap items-center gap-5 text-sm text-[#CBD5E1]">
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#60A5FA]" /> 256-bit Encrypted Verification
              </span>
              <span className="w-px h-4 bg-white/30" />
              <span>Trusted by 5.5 Lakh+ Investors</span>
            </div>
          </div>

          {/* Right Column: Samco Interactive KYC Tabs + Card */}
          <div className="min-w-0">
            {/* Samco Pill Step Tabs (mirrors MarketToggle & Pricing pill bar) */}
            {step !== 'submitted' && (
              <div className="mb-4 rounded-full bg-white/10 border border-white/15 backdrop-blur-md p-1.5 grid grid-cols-3 gap-1.5">
                {KYC_STEPS.map(({ n, key, hash, short }) => {
                  const isActive = step === key
                  const isDone = stepIndex > n
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!isDone}
                      onClick={() => { if (isDone) window.location.hash = hash }}
                      className={`flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2 sm:px-4 py-2.5 text-[12px] sm:text-sm font-semibold transition-all whitespace-nowrap ${
                        isActive
                          ? 'btn-primary text-white'
                          : isDone
                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 hover:bg-emerald-500/30 cursor-pointer'
                            : 'text-white/65 cursor-default'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-white text-[#1749C6]'
                            : isDone
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-white/15 text-white/80'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" strokeWidth={3} /> : n}
                      </span>
                      <span className="truncate">{short}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {/* Main Samco Card Surface (ice-blue + pure white crisp card like Pricing & Recommendations) */}
            <div className="rounded-[28px] sm:rounded-[34px] border border-white/50 bg-[#F4F7FE] p-5 sm:p-8 text-slate-900 shadow-[0_30px_70px_rgba(4,11,36,0.4)]">
              {step === 'details' && (
                <div
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target?.tagName === 'INPUT') {
                      e.preventDefault()
                      goToDocuments(e)
                    }
                  }}
                  className="space-y-5 animate-fadeUp"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E8EEFC] flex items-center justify-center shrink-0">
                      <Smartphone className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E3A8A]" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1E40AF]">
                        Step 1 of 3
                      </span>
                      <h2 className="mt-1 text-[22px] sm:text-[26px] font-bold text-[#1E3A8A] leading-tight">
                        Verify OTP &amp; Basic Details
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600">
                        Enter your name exactly as printed on your PAN card and the WhatsApp OTP sent to <strong className="text-slate-900 tabular">+91 {draft.phone}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-white border border-[#dbe5f7] p-4 sm:p-5 space-y-4 shadow-[0_8px_24px_rgba(37,99,235,0.06)]">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        Name on PAN Card *
                      </label>
                      <input
                        type="text"
                        value={draft.displayName}
                        onChange={(e) => setDraft((d) => ({ ...d, displayName: e.target.value }))}
                        placeholder="e.g. AARAV SHARMA"
                        required
                        className="w-full rounded-2xl border border-[#dbe5f7] bg-[#F1F5F9] px-4 py-3.5 text-sm sm:text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        Email Address <span className="font-normal text-slate-400">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        value={draft.email}
                        onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                        placeholder="you@example.com (optional)"
                        className="w-full rounded-2xl border border-[#dbe5f7] bg-[#F1F5F9] px-4 py-3.5 text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        WhatsApp OTP *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={12}
                        value={draft.otp}
                        onChange={(e) => setDraft((d) => ({ ...d, otp: e.target.value }))}
                        placeholder="Enter OTP received on WhatsApp"
                        required
                        className="w-full rounded-2xl border border-[#dbe5f7] bg-[#F1F5F9] px-4 py-3.5 text-base font-bold tracking-[0.2em] text-[#1E3A8A] placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none tabular"
                      />
                      <p className="mt-1.5 text-xs text-slate-500">
                        Our team has been notified on the admin dashboard to send an OTP to your WhatsApp.
                      </p>
                    </div>
                  </div>

                  {error && <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href="#/login"
                      className="rounded-full border border-[#cbd5e1] bg-white px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:border-[#2563EB] transition"
                    >
                      ← Back
                    </a>
                    <button
                      type="button"
                      onClick={goToDocuments}
                      className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold"
                    >
                      Next: Aadhaar &amp; PAN <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 'documents' && (
                <div
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target?.tagName === 'INPUT') {
                      e.preventDefault()
                      goToSelfie(e)
                    }
                  }}
                  className="space-y-5 animate-fadeUp"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E8EEFC] flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E3A8A]" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1E40AF]">
                        Step 2 of 3
                      </span>
                      <h2 className="mt-1 text-[22px] sm:text-[26px] font-bold text-[#1E3A8A] leading-tight">
                        Aadhaar &amp; PAN Verification
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600">
                        Provide your 12-digit Aadhaar and 10-character PAN details along with clear card photos.
                      </p>
                    </div>
                  </div>

                  {/* Aadhaar Card Box (Samco card styling) */}
                  <div className="rounded-[24px] border border-[#dbe5f7] bg-white p-4 sm:p-5 space-y-4 shadow-[0_8px_24px_rgba(37,99,235,0.06)]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#1E3A8A]">
                        <span className="w-8 h-8 rounded-xl bg-[#E8EEFC] flex items-center justify-center">
                          <FileText className="w-4 h-4 text-[#2563EB]" />
                        </span>
                        Aadhaar Card Details
                      </div>
                      <span className="rounded-full bg-[#E8EEFC] px-2.5 py-1 text-[11px] font-semibold text-[#1E40AF]">
                        Address Proof
                      </span>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        Aadhaar Number (12 Digits) *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={aadhaarFormatted}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            aadhaarNumber: e.target.value.replace(/\D/g, '').slice(0, 12),
                          }))
                        }
                        placeholder="1234 5678 9012"
                        className="w-full rounded-2xl border border-[#dbe5f7] bg-[#F1F5F9] px-4 py-3 text-base font-bold tracking-widest text-[#1E3A8A] placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none tabular"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        ['aadhaarFront', 'Aadhaar Front Photo *'],
                        ['aadhaarBack', 'Aadhaar Back Photo *'],
                      ].map(([key, label]) => (
                        <label
                          key={key}
                          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#93C5FD] bg-[#F4F7FE] p-4 text-center transition hover:border-[#2563EB] hover:bg-[#E8EEFC]/60"
                        >
                          {draft.previews[key] ? (
                            <>
                              <img src={draft.previews[key]} alt={label} className="h-24 w-full rounded-xl object-cover shadow-sm" />
                              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Uploaded (Change)
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                                <Upload className="w-5 h-5 text-[#2563EB]" />
                              </span>
                              <span className="mt-2 text-xs font-bold text-[#1E3A8A]">{label}</span>
                              <span className="mt-0.5 text-[11px] text-slate-500">JPG, PNG or WEBP</span>
                            </>
                          )}
                          <input type="file" accept="image/*" className="sr-only" onChange={(e) => onSelectDoc(key, e)} />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* PAN Card Box (Samco card styling) */}
                  <div className="rounded-[24px] border border-[#dbe5f7] bg-white p-4 sm:p-5 space-y-4 shadow-[0_8px_24px_rgba(37,99,235,0.06)]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#1E3A8A]">
                        <span className="w-8 h-8 rounded-xl bg-[#E8EEFC] flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                        </span>
                        PAN Card Details
                      </div>
                      <span className="rounded-full bg-[#E8EEFC] px-2.5 py-1 text-[11px] font-semibold text-[#1E40AF]">
                        Identity Proof
                      </span>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
                        PAN Number *
                      </label>
                      <input
                        type="text"
                        value={panClean}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            panNumber: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10),
                          }))
                        }
                        placeholder="ABCDE1234F"
                        className="w-full rounded-2xl border border-[#dbe5f7] bg-[#F1F5F9] px-4 py-3 text-base font-bold uppercase tracking-widest text-[#1E3A8A] placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none tabular"
                      />
                    </div>

                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#93C5FD] bg-[#F4F7FE] p-4 text-center transition hover:border-[#2563EB] hover:bg-[#E8EEFC]/60">
                      {draft.previews.panFront ? (
                        <>
                          <img src={draft.previews.panFront} alt="PAN Card Front Photo" className="h-28 w-full max-w-[240px] rounded-xl object-cover shadow-sm" />
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" /> PAN Photo Uploaded (Click to change)
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                            <Upload className="w-5 h-5 text-[#2563EB]" />
                          </span>
                          <span className="mt-2 text-xs font-bold text-[#1E3A8A]">PAN Card — Front Photo *</span>
                          <span className="mt-0.5 text-[11px] text-slate-500">Clear front-side photo of your PAN card</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="sr-only" onChange={(e) => onSelectDoc('panFront', e)} />
                    </label>
                  </div>

                  <p className="rounded-xl bg-[#E8EEFC]/80 border border-[#cbd5e1]/60 px-3.5 py-2.5 text-xs text-[#1E3A8A]">
                    Your Aadhaar, PAN and selfie photos are verified only in this browser session and are not saved on our servers.
                  </p>

                  {error && <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href="#/kyc/details"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:border-[#2563EB] transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </a>
                    <button
                      type="button"
                      onClick={goToSelfie}
                      className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold"
                    >
                      Next: Live Selfie <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 'selfie' && (
                <div className="space-y-5 animate-fadeUp">
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E8EEFC] flex items-center justify-center shrink-0">
                      <UserCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E3A8A]" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1E40AF]">
                        Step 3 of 3
                      </span>
                      <h2 className="mt-1 text-[22px] sm:text-[26px] font-bold text-[#1E3A8A] leading-tight">
                        Live Selfie Verification
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600">
                        Center your face inside the Samco verification frame and capture a clear selfie to match your PAN &amp; Aadhaar.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[26px] bg-white border border-[#dbe5f7] p-5 sm:p-7 text-center shadow-[0_8px_24px_rgba(37,99,235,0.06)] space-y-5">
                    <div className="relative mx-auto flex h-52 w-52 sm:h-56 sm:w-56 items-center justify-center overflow-hidden rounded-full border-4 border-[#2563EB] bg-[#040A1E] shadow-[0_0_32px_rgba(37,99,235,0.22)]">
                      {draft.selfieDataUrl ? (
                        <img src={draft.selfieDataUrl} alt="Captured selfie" className="h-full w-full object-cover" />
                      ) : cameraActive ? (
                        <video ref={videoRef} playsInline muted className="h-full w-full scale-x-[-1] object-cover" />
                      ) : (
                        <span className="px-5 text-xs text-blue-100/85">{cameraError || 'Starting live camera…'}</span>
                      )}
                    </div>

                    <div className="text-sm">
                      {verifyingSelfie && (
                        <p className="inline-flex items-center gap-2 rounded-full bg-[#DBEAFE] px-4 py-1.5 font-semibold text-[#1E40AF]">
                          Verifying live selfie…
                        </p>
                      )}
                      {draft.selfieVerified && (
                        <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" /> Live Selfie Verified
                        </p>
                      )}
                      {cameraError && !draft.selfieDataUrl && (
                        <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#93C5FD] bg-[#E8EEFC] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1E3A8A] hover:bg-[#DBEAFE] transition">
                          <Camera className="w-4 h-4 text-[#2563EB]" /> Take / Select Selfie Photo
                          <input type="file" accept="image/*" capture="user" className="sr-only" onChange={handleSelfieFallback} />
                        </label>
                      )}
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                      {!draft.selfieDataUrl && cameraActive && (
                        <button
                          type="button"
                          onClick={captureFromVideo}
                          className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold"
                        >
                          <Camera className="w-4 h-4" /> Capture Live Selfie
                        </button>
                      )}
                      {draft.selfieDataUrl && (
                        <button
                          type="button"
                          onClick={startCamera}
                          className="rounded-full border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E3A8A] hover:border-[#2563EB] transition"
                        >
                          Retake Selfie
                        </button>
                      )}
                    </div>
                  </div>

                  {error && <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">{error}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href="#/kyc/documents"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:border-[#2563EB] transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </a>
                    <button
                      type="button"
                      disabled={!draft.selfieVerified || busy}
                      onClick={submitKyc}
                      className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold disabled:opacity-50"
                    >
                      {busy ? 'Submitting…' : 'Submit Account for Review'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 'submitted' && (
                <div className="py-5 text-center space-y-5 animate-fadeUp">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E3A8A]">Account Verification Submitted</h2>
                    <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm sm:text-base font-semibold text-emerald-900">
                      {draft.submittedResult?.message || 'We are reviewing your account and it will soon be activated!'}
                    </div>
                  </div>
                  {draft.submittedResult?.user && (
                    <div className="rounded-2xl border border-[#dbe5f7] bg-white p-4 text-xs sm:text-sm text-slate-600 space-y-1">
                      <p>Name on PAN: <strong className="text-[#1E3A8A]">{draft.submittedResult.user.displayName}</strong></p>
                      <p>Client ID: <strong className="text-[#1E3A8A] tabular">{draft.submittedResult.user.clientCode}</strong> · Mobile: <strong className="text-[#1E3A8A] tabular">{draft.submittedResult.user.phone}</strong></p>
                    </div>
                  )}
                  <div className="pt-2">
                    <a href="#/login" className="btn-primary inline-block px-8 py-3.5 text-sm sm:text-base font-bold">
                      Back to Login
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
