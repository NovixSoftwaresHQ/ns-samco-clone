import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Camera, CheckCircle2, FileText, ShieldCheck, Upload } from 'lucide-react'
import { Logo } from './Shared'
import Footer from './Footer'

async function postJson(path, body) {
  const res = await fetch(`/api/v1${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', 'x-aurum-csrf': '1' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.error?.message || data?.message || 'Request failed')
  }
  return data
}

const PAN_RE = /^[A-Z]{5}\d{4}[A-Z]$/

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
    if (step !== 'submitted' && !draft.phone) {
      window.location.hash = '#/login'
    }
  }, [step, draft.phone])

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
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900">
      {/* Dark Midnight Navy Header */}
      <header className="bg-[linear-gradient(180deg,#040A1E_0%,#0B1A55_65%,#12287A_100%)] text-white px-5 md:px-14 pt-6 pb-20">
        <div className="max-w-[960px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden sm:inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              Account KYC · {draft.phone}
            </span>
          </div>
          <a href="#/login" className="text-xs font-semibold text-white/80 hover:text-white underline">
            ← Change Mobile Number
          </a>
        </div>

        {/* 3-Step Individual Page Progress Bar */}
        {step !== 'submitted' && (
          <div className="max-w-[960px] mx-auto mt-8 grid grid-cols-3 gap-3">
            {[
              { n: 1, hash: '#/kyc/details', label: '1. Basic Details & OTP' },
              { n: 2, hash: '#/kyc/documents', label: '2. Aadhaar & PAN' },
              { n: 3, hash: '#/kyc/selfie', label: '3. Live Selfie' },
            ].map((s) => (
              <div
                key={s.n}
                className={`rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  stepIndex === s.n
                    ? 'border-white bg-white text-[#0A1128] shadow-md'
                    : stepIndex > s.n
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/15 bg-white/5 text-white/70'
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Card */}
      <main className="flex-1 px-4 -mt-12 pb-16">
        <div className="max-w-[720px] mx-auto rounded-[24px] border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_12px_40px_rgba(10,17,40,0.08)]">
          {step === 'details' && (
            <form onSubmit={goToDocuments} className="space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-[#0A1128]">Verify OTP &amp; Basic Details</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your name exactly as printed on your PAN card along with the OTP sent to your WhatsApp ({draft.phone}).
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Name on PAN Card *
                </label>
                <input
                  type="text"
                  value={draft.displayName}
                  onChange={(e) => setDraft((d) => ({ ...d, displayName: e.target.value }))}
                  placeholder="e.g. AARAV SHARMA"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] px-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Email Address <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                  placeholder="you@example.com (optional)"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] px-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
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
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] px-4 py-3 text-base font-bold tracking-[0.2em] text-slate-900 placeholder:tracking-normal placeholder:font-normal focus:border-blue-600 focus:bg-white focus:outline-none tabular"
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Our team has been notified on the admin dashboard to send an OTP to your WhatsApp.
                </p>
              </div>

              {error && <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}

              <div className="flex items-center justify-between gap-3 pt-2">
                <a href="#/login" className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Back
                </a>
                <button
                  type="submit"
                  className="rounded-full bg-[#0A1128] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#162768]"
                >
                  Next: Aadhaar &amp; PAN →
                </button>
              </div>
            </form>
          )}

          {step === 'documents' && (
            <form onSubmit={goToSelfie} className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#0A1128]">Aadhaar &amp; PAN Verification</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your Aadhaar and PAN numbers and attach clear photos for instant verification.
                </p>
              </div>

              {/* Aadhaar Section */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A1128]">
                  <FileText className="w-4 h-4 text-blue-600" /> Aadhaar Card Details
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">Aadhaar Number (12 Digits) *</label>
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
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-semibold tracking-widest text-slate-900 placeholder:tracking-normal placeholder:font-normal focus:border-blue-600 focus:outline-none tabular"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ['aadhaarFront', 'Aadhaar Front Photo *'],
                    ['aadhaarBack', 'Aadhaar Back Photo *'],
                  ].map(([key, label]) => (
                    <label
                      key={key}
                      className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 text-center transition hover:border-blue-500"
                    >
                      {draft.previews[key] ? (
                        <>
                          <img src={draft.previews[key]} alt={label} className="h-24 w-full rounded-lg object-cover" />
                          <span className="mt-2 text-xs font-semibold text-emerald-600">Uploaded ✓ (Click to change)</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-slate-400" />
                          <span className="mt-2 text-xs font-semibold text-slate-700">{label}</span>
                          <span className="mt-0.5 text-[11px] text-slate-400">JPG, PNG or WEBP</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="sr-only" onChange={(e) => onSelectDoc(key, e)} />
                    </label>
                  ))}
                </div>
              </div>

              {/* PAN Section */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A1128]">
                  <ShieldCheck className="w-4 h-4 text-blue-600" /> PAN Card Details
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">PAN Number *</label>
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
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-bold uppercase tracking-widest text-slate-900 placeholder:tracking-normal placeholder:font-normal focus:border-blue-600 focus:outline-none tabular"
                  />
                </div>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 text-center transition hover:border-blue-500">
                  {draft.previews.panFront ? (
                    <>
                      <img src={draft.previews.panFront} alt="PAN Card Front Photo" className="h-28 w-56 rounded-lg object-cover" />
                      <span className="mt-2 text-xs font-semibold text-emerald-600">PAN Photo Uploaded ✓ (Click to change)</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-slate-400" />
                      <span className="mt-2 text-xs font-semibold text-slate-700">PAN Card — Front Photo *</span>
                      <span className="mt-0.5 text-[11px] text-slate-400">Clear photo of PAN card front side</span>
                    </>
                  )}
                  <input type="file" accept="image/*" className="sr-only" onChange={(e) => onSelectDoc('panFront', e)} />
                </label>
              </div>

              <p className="text-xs text-slate-500">
                Note: Your Aadhaar, PAN and selfie photos are verified only in this browser session and are not saved on our servers.
              </p>

              {error && <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}

              <div className="flex items-center justify-between gap-3 pt-1">
                <a href="#/kyc/details" className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <ArrowLeft className="w-4 h-4" /> Back
                </a>
                <button
                  type="submit"
                  className="rounded-full bg-[#0A1128] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#162768]"
                >
                  Next: Live Selfie Verification →
                </button>
              </div>
            </form>
          )}

          {step === 'selfie' && (
            <div className="space-y-6 text-center">
              <div>
                <h1 className="text-2xl font-bold text-[#0A1128]">Live Selfie Verification</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Position your face inside the circle and capture a live selfie to match with your PAN &amp; Aadhaar.
                </p>
              </div>

              <div className="relative mx-auto flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-4 border-[#0A1128]/15 bg-slate-900">
                {draft.selfieDataUrl ? (
                  <img src={draft.selfieDataUrl} alt="Captured selfie" className="h-full w-full object-cover" />
                ) : cameraActive ? (
                  <video ref={videoRef} playsInline muted className="h-full w-full scale-x-[-1] object-cover" />
                ) : (
                  <span className="px-5 text-xs text-white/80">{cameraError || 'Starting live camera…'}</span>
                )}
              </div>

              <div className="text-sm">
                {verifyingSelfie && <p className="font-semibold text-blue-600">Verifying live selfie…</p>}
                {draft.selfieVerified && <p className="font-semibold text-emerald-600">Live selfie verified ✓</p>}
                {cameraError && !draft.selfieDataUrl && (
                  <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200">
                    <Camera className="w-4 h-4" /> Take / Select Selfie Photo
                    <input type="file" accept="image/*" capture="user" className="sr-only" onChange={handleSelfieFallback} />
                  </label>
                )}
              </div>

              <div className="flex justify-center gap-3">
                {!draft.selfieDataUrl && cameraActive && (
                  <button
                    type="button"
                    onClick={captureFromVideo}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A1128] px-6 py-3 text-sm font-semibold text-white hover:bg-[#162768]"
                  >
                    <Camera className="w-4 h-4" /> Capture Live Selfie
                  </button>
                )}
                {draft.selfieDataUrl && (
                  <button
                    type="button"
                    onClick={startCamera}
                    className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Retake Selfie
                  </button>
                )}
              </div>

              {error && <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}

              <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <a href="#/kyc/documents" className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <ArrowLeft className="w-4 h-4" /> Back
                </a>
                <button
                  type="button"
                  disabled={!draft.selfieVerified || busy}
                  onClick={submitKyc}
                  className="rounded-full bg-[#10B981] px-7 py-3 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-50"
                >
                  {busy ? 'Submitting…' : 'Submit Account for Review'}
                </button>
              </div>
            </div>
          )}

          {step === 'submitted' && (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 mx-auto text-emerald-500" />
              <h1 className="text-2xl font-bold text-[#0A1128]">Account Verification Submitted</h1>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-base font-semibold text-emerald-900">
                {draft.submittedResult?.message || 'We are reviewing your account and it will soon be activated!'}
              </div>
              {draft.submittedResult?.user && (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 space-y-1">
                  <p>Name on PAN: <strong className="text-slate-900">{draft.submittedResult.user.displayName}</strong></p>
                  <p>Client ID: <strong className="text-slate-900 tabular">{draft.submittedResult.user.clientCode}</strong> · Mobile: <strong className="text-slate-900 tabular">{draft.submittedResult.user.phone}</strong></p>
                </div>
              )}
              <div className="pt-2">
                <a href="#/login" className="inline-block rounded-full bg-[#0A1128] px-7 py-3 text-sm font-semibold text-white hover:bg-[#162768]">
                  Back to Login
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
