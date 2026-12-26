import { useEffect, useMemo, useRef, useState } from 'react'
import { User, House, Wallet, Plus, Minus, X, Info, Smartphone, FileText, Upload, PenLine, CheckCircle2, ArrowLeft } from 'lucide-react'
import { Logo, Stars, Avatar, Collapse } from './Shared'
import { Phone, USPicksScreen, useResponsiveScale } from './Phone'
import Footer from './Footer'

const TERMINAL_URL = (
  import.meta.env.VITE_TERMINAL_URL ||
  (typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:3000'
    : 'https://ns-samco-backend-user.vercel.app')
).replace(/\/+$/, '')

function normalizeTenDigits(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.length >= 12 && digits.startsWith('91')) return digits.slice(2, 12)
  if (digits.length >= 11 && digits.startsWith('0')) return digits.slice(1, 11)
  return digits.slice(0, 10)
}

const TRANSIENT_STATUSES = new Set([502, 503, 504])

async function postJson(path, body, { onRetry } = {}) {
  const maxAttempts = 3
  let lastErr = null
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
        if (TRANSIENT_STATUSES.has(res.status) && attempt < maxAttempts) {
          onRetry?.(attempt)
          await new Promise((r) => setTimeout(r, attempt * 1500))
          continue
        }
        throw new Error(data?.error?.message || data?.message || `Request failed (${res.status})`)
      }
      return data
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId)
      lastErr = err
      const isNetworkOrAbort =
        err?.name === 'AbortError' ||
        err instanceof TypeError ||
        /load failed|failed to fetch|network/i.test(String(err?.message || ''))
      if (isNetworkOrAbort && attempt < maxAttempts) {
        onRetry?.(attempt)
        await new Promise((r) => setTimeout(r, attempt * 1500))
        continue
      }
      throw new Error(
        err?.name === 'AbortError'
          ? 'Server is taking longer than expected to wake up. Please tap Get OTP again.'
          : err?.message || 'Unable to reach server. Please check your connection.',
      )
    }
  }
  throw lastErr || new Error('Request failed')
}

/* ------------------------------------------------------------------ */
/* Lead form: mobile -> backend check -> OTP login OR Aadhaar/PAN/Selfie KYC */
/* ------------------------------------------------------------------ */
function LeadCard({ onStartKyc }) {
  const [step, setStep] = useState('mobile') // mobile | otp | done
  const [mobile, setMobile] = useState('')
  const [checkedPhone, setCheckedPhone] = useState('')
  const [existingName, setExistingName] = useState('')
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [reviewInfo, setReviewInfo] = useState(null)
  const [timer, setTimer] = useState(30)
  const [busy, setBusy] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')

  const inputs = useRef([])
  const mobileInputRef = useRef(null)
  const autoCheckedRef = useRef(false)
  const valid = /^\d{10}$/.test(mobile)

  useEffect(() => {
    // Pre-warm API server on login mount so Render/Neon cold starts don't stall Get OTP
    fetch('/api/v1/auth/me', { method: 'GET', credentials: 'same-origin', cache: 'no-store' }).catch(() => {})
  }, [])

  useEffect(() => {
    if (step !== 'otp' || timer === 0) return
    const t = setTimeout(() => setTimer((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [step, timer])

  const checkPhoneOnBackend = async (tenDigits) => {
    if (busy) return
    setBusy(true)
    setError('')
    setStatusMsg('')
    try {
      const res = await postJson(
        '/auth/phone/check',
        { phone: tenDigits },
        { onRetry: () => setStatusMsg('Waking up server, retrying…') },
      )
      setStatusMsg('')
      setCheckedPhone(res.phone)
      setExistingName(res.displayName || '')
      if (res.exists) {
        if (res.status === 'PENDING') {
          setReviewInfo({
            displayName: res.displayName,
            phone: res.phone,
            message: 'We are reviewing your account and it will soon be activated!',
          })
          setStep('done')
          return
        }
        if (res.status === 'SUSPENDED') {
          setError('This account is suspended. Please contact support.')
          return
        }
        setTimer(30)
        setOtp(Array(6).fill(''))
        setStep('otp')
        setTimeout(() => inputs.current[0]?.focus(), 50)
      } else if (onStartKyc) {
        onStartKyc(res.phone)
      }
    } catch (err) {
      setStatusMsg('')
      setError(err.message || 'Unable to reach backend server')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    const hash = window.location.hash
    const qIndex = hash.indexOf('?')
    if (qIndex === -1 || autoCheckedRef.current) return
    const p = normalizeTenDigits(new URLSearchParams(hash.slice(qIndex + 1)).get('phone'))
    if (p && /^\d{10}$/.test(p)) {
      autoCheckedRef.current = true
      setMobile(p)
      void checkPhoneOnBackend(p)
    }
  }, [])

  const sendOtp = async (e) => {
    if (e?.preventDefault) e.preventDefault()
    if (e?.stopPropagation) e.stopPropagation()
    const current = normalizeTenDigits(mobile || mobileInputRef.current?.value)
    if (current !== mobile) setMobile(current)
    if (!/^\d{10}$/.test(current)) {
      setError('Please enter a valid 10-digit mobile number')
      return
    }
    await checkPhoneOnBackend(current)
  }

  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '')
    if (d.length > 1) {
      const arr = d.slice(0, 6).split('')
      setOtp((o) => o.map((_, k) => arr[k] ?? ''))
      inputs.current[Math.min(arr.length, 5)]?.focus()
      return
    }
    setOtp((o) => o.map((x, k) => (k === i ? d : x)))
    if (d && i < 5) inputs.current[i + 1]?.focus()
  }

  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) inputs.current[i - 1]?.focus()
  }

  const verify = async (e) => {
    if (e?.preventDefault) e.preventDefault()
    if (e?.stopPropagation) e.stopPropagation()
    if (busy) return
    const code = otp.join('').trim()
    if (!code) { setError('Please enter the OTP sent on WhatsApp'); return }
    setBusy(true)
    setError('')
    try {
      const { user, handoffToken } = await postJson('/auth/phone/verify-otp', { phone: checkedPhone, otp: code })
      const dest = user?.role === 'ADMIN' ? '/admin' : '/dashboard'
      const qs = handoffToken ? `?handoff=${encodeURIComponent(handoffToken)}` : ''
      window.location.assign(`${TERMINAL_URL}${dest}${qs}`)
    } catch (err) {
      setError(err.message || 'Verification failed')
      setBusy(false)
    }
  }

  return (
    <div
      className="relative rounded-[28px] sm:rounded-[32px] border border-white/20 bg-[linear-gradient(160deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_45%,rgba(255,255,255,0.03)_100%)] backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.3)] px-5 sm:px-9 pt-9 sm:pt-11 pb-10 sm:pb-12 text-white min-w-0"
      style={{ WebkitBackdropFilter: 'blur(24px)' }}
    >
      {step === 'mobile' && (
        <div
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              void sendOtp(e)
            }
          }}
          className="animate-fadeUp"
        >
          <h2 className="text-center text-[26px] sm:text-[32px] font-semibold leading-snug">Trade Smarter with Free Recommendations</h2>
          <label className="mt-8 flex items-center gap-2 rounded-2xl bg-[#F1F1F3] px-4 h-[64px] text-[20px] text-slate-900 focus-within:ring-2 focus-within:ring-blue-400">
            <span>+91</span>
            <input
              ref={mobileInputRef}
              type="tel"
              value={mobile}
              onChange={(e) => { setMobile(normalizeTenDigits(e.target.value)); setError('') }}
              onInput={(e) => {
                const next = normalizeTenDigits(e.currentTarget.value)
                if (next !== mobile) setMobile(next)
              }}
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              placeholder="Mobile Number*"
              aria-label="Mobile Number"
              className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-slate-500 tabular"
            />
          </label>
          {statusMsg && <p className="mt-2 text-[14px] text-blue-200">{statusMsg}</p>}
          {error && <p className="mt-2 text-[14px] text-amber-300">{error}</p>}
          <button
            type="button"
            disabled={busy}
            onClick={() => void sendOtp()}
            className={`mt-7 w-full h-[58px] rounded-full text-[21px] transition touch-manipulation ${
              valid && !busy ? 'btn-primary cursor-pointer' : 'bg-[#1a2366]/80 border border-white/10 text-white/60'
            }`}
          >
            {busy ? 'Checking…' : 'Get OTP'}
          </button>
          <Disclaimer />
        </div>
      )}

      {step === 'otp' && (
        <div
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              void verify(e)
            }
          }}
          className="animate-fadeUp"
        >
          <button type="button" onClick={() => { setStep('mobile'); setError('') }} className="flex items-center gap-1 text-[15px] text-white/80 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Change number
          </button>
          <h2 className="mt-3 text-center text-[26px] sm:text-[30px] font-semibold">Verify WhatsApp OTP</h2>
          <p className="mt-2 text-center text-[15px] text-white/80">
            {existingName ? `Welcome back, ${existingName}. ` : ''}Enter the OTP sent on WhatsApp to <b className="text-white tabular">{checkedPhone}</b>
          </p>
          <div className="mt-7 flex justify-center gap-2 sm:gap-3">
            {otp.map((d, i) => (
              <input
                key={i}
                ref={(el) => (inputs.current[i] = el)}
                type="text"
                value={d}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKey(i, e)}
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                maxLength={6}
                aria-label={`OTP digit ${i + 1}`}
                className="w-11 h-14 sm:w-14 sm:h-16 rounded-xl bg-[#F1F1F3] text-slate-900 text-center text-[24px] font-semibold outline-none focus:ring-2 focus:ring-blue-400 tabular"
              />
            ))}
          </div>
          {error && <p className="mt-3 text-center text-[14px] text-amber-300">{error}</p>}
          <button
            type="button"
            disabled={busy}
            onClick={() => void verify()}
            className={`mt-7 w-full h-[58px] rounded-full text-[21px] transition touch-manipulation ${otp.join('').trim() && !busy ? 'btn-primary cursor-pointer' : 'bg-[#1a2366]/80 border border-white/10 text-white/50'}`}
          >
            {busy ? 'Logging in…' : 'Verify & Open Dashboard'}
          </button>
          <p className="mt-5 text-center text-[15px] text-white/80">
            {timer > 0 ? <>Resend OTP in <span className="tabular">00:{String(timer).padStart(2, '0')}</span></> : (
              <button type="button" onClick={() => checkPhoneOnBackend(mobile)} className="underline hover:text-white">Resend WhatsApp OTP</button>
            )}
          </p>
        </div>
      )}

      {step === 'done' && (
        <div className="text-center animate-fadeUp py-5 space-y-3">
          <CheckCircle2 className="w-16 h-16 mx-auto text-emerald-400" />
          <h2 className="text-[24px] sm:text-[26px] font-semibold">KYC Verification Submitted</h2>
          <p className="rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-[15px] font-medium text-emerald-100 leading-relaxed">
            {reviewInfo?.message || 'We are reviewing your account and it will soon be activated!'}
          </p>
          {reviewInfo && (
            <p className="text-xs text-white/80 tabular">
              {reviewInfo.displayName ? `${reviewInfo.displayName} · ` : ''}
              {reviewInfo.clientCode ? `${reviewInfo.clientCode} · ` : ''}
              {reviewInfo.phone}
            </p>
          )}
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => { setStep('mobile'); setMobile(''); setError('') }} className="btn-primary px-7 py-3 text-[16px]">
              Back to Login
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Disclaimer() {
  return (
    <>
      <p className="mt-9 text-center text-[16px] text-white/85 leading-relaxed">
        By proceeding, you agree to our <button type="button" onClick={(e) => e.preventDefault()} className="underline hover:text-white">Privacy Policy</button><br />
        and <button type="button" onClick={(e) => e.preventDefault()} className="underline hover:text-white">Terms and Conditions</button>.
      </p>
      <div className="mt-5 flex items-center justify-center gap-3">
        <div className="scale-90"><Stars rating={4.5} /></div>
        <span className="text-[17px] font-semibold">4.5 | 1M+ Downloads</span>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Order ticket phone screen                                           */
/* ------------------------------------------------------------------ */
function OrderScreen() {
  const chips = (arr, active) => arr.map((c) => (
    <span key={c} className={`px-2 py-1 rounded-full text-[7.5px] font-semibold ${c === active ? 'bg-[#1E1B4B] text-white' : 'bg-white text-slate-700 shadow-sm'}`}>{c}</span>
  ))
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_80%_0%,#1f6b4a_0%,#0b2b22_40%,#000_75%)]">
      <div className="absolute top-[38px] inset-x-0 bottom-0 bg-[#F1F3F7] rounded-t-[22px] px-3 pt-4 text-slate-900">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 text-[12px]"><b>Buy</b><span className="text-slate-400">Sell</span></div>
          <span className="w-5 h-5 rounded-full bg-white shadow flex items-center justify-center"><X className="w-3 h-3" /></span>
        </div>
        <div className="mt-2 flex items-center gap-1.5">{chips(['Normal Order', 'GTT', 'SIP'], 'Normal Order')}<Info className="ml-auto w-3.5 h-3.5 text-slate-500" /></div>
        <div className="mt-3 rounded-xl bg-white p-2.5 shadow-sm">
          <div className="flex items-start gap-2">
            <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">T</span>
            <div className="flex-1"><div className="text-[9px] font-semibold">TYREINFRA <span className="text-slate-400 font-normal">· NSE</span></div><div className="text-[6.5px] text-slate-400">TYRE INFRA LTD</div></div>
            <div className="text-right"><div className="text-[9.5px] font-semibold tabular">₹1,651.40</div><div className="text-[7px] text-emerald-500">▴8.35 (0.51%)</div></div>
          </div>
          <div className="mt-2 flex justify-between text-[6.5px] text-slate-500 tabular"><span>Bid 1,651.35 (841)</span><span>Ask 1,651.40 (12130)</span></div>
        </div>
        <div className="mt-3 flex gap-1.5">{chips(['MTF', 'Intraday', 'Delivery', 'Cover', 'Bracket'], 'MTF')}</div>
        <div className="mt-3 text-[7px] text-slate-400">Quantity</div>
        <div className="mt-1 rounded-lg bg-white px-2.5 py-2 flex items-center text-[9px] tabular">10
          <span className="ml-auto flex gap-1.5"><span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center"><Minus className="w-2.5 h-2.5" /></span><span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center"><Plus className="w-2.5 h-2.5" /></span></span>
        </div>
        <div className="mt-2 text-[7px] text-slate-400">Price</div>
        <div className="mt-1 rounded-lg bg-white px-2.5 py-2 text-[9px] tabular">₹ 1651.25</div>
        <div className="mt-2.5 flex gap-1.5">{chips(['Mkt', 'Limit', 'SL-M', 'SL'], 'Limit')}</div>
        <div className="mt-2.5 text-[7.5px] text-blue-600 font-semibold">Advanced options ⌄</div>
        <div className="mt-5 rounded-xl bg-white p-2.5 text-[7px] text-slate-500 space-y-1 tabular">
          <div className="flex justify-between"><span>Funds Required</span><span className="text-slate-800">₹5,822.62</span></div>
          <div className="flex justify-between"><span>Funds Available</span><span className="text-slate-800">₹95,839.17</span></div>
        </div>
        <div className="absolute bottom-6 inset-x-3 h-9 rounded-xl bg-[#1E1B4B] text-white text-[10px] font-semibold flex items-center justify-center">Buy</div>
      </div>
    </div>
  )
}

/* Dark "particle dunes" background */
function Dunes() {
  const dots = useMemo(() => {
    let s = 7
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: 160 }, () => ({ x: r() * 100, y: 45 + r() * 55, o: 0.2 + r() * 0.6 }))
  }, [])
  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="absolute bottom-0 w-full h-[70%]" viewBox="0 0 1440 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="dune1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1a4a" stopOpacity=".85" /><stop offset="1" stopColor="#020617" /></linearGradient>
          <linearGradient id="dune2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#131c3a" /><stop offset="1" stopColor="#05070f" /></linearGradient>
        </defs>
        <path d="M0 220 C 200 120, 420 260, 640 200 S 1080 90, 1440 210 V600 H0Z" fill="url(#dune1)" />
        <path d="M0 360 C 260 260, 520 420, 820 330 S 1240 260, 1440 340 V600 H0Z" fill="url(#dune2)" />
        <path d="M0 470 C 300 410, 640 520, 960 450 S 1300 420, 1440 470 V600 H0Z" fill="#03050c" />
      </svg>
      {dots.map((d, i) => (
        <span key={i} className="absolute w-[2px] h-[2px] rounded-full bg-slate-200" style={{ left: `${d.x}%`, top: `${d.y}%`, opacity: d.o }} />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
const STEPS = [
  { icon: Smartphone, title: 'Verify Mobile & Email', desc: 'Enter your mobile number and verify it with an OTP to get started.' },
  { icon: FileText, title: 'Enter PAN & Aadhaar', desc: 'Fill in your PAN and Aadhaar details to fetch your KYC information.' },
  { icon: Upload, title: 'Upload Documents', desc: 'Upload your signature, photo and bank proof in a few taps.' },
  { icon: PenLine, title: 'E-sign & Start Trading', desc: 'E-sign the application with Aadhaar OTP and your account is ready.' },
]

const DOCS = [
  { icon: User, title: 'Identify Proof', desc: 'Your PAN is required as identity proof and to fetch your ITR Name.' },
  { icon: House, title: 'Address Proof', desc: 'Your Aadhaar required as address proof. Ensure it is linked to a mobile number.' },
  { icon: Wallet, title: 'Income Proof', desc: 'Required only if you wish to activate F&O, Commodities segments.' },
]

const REVIEWS = [
  { name: 'Sonali Priya', text: 'One of the best trading apps out there! Thanks to samco’s daily stock update, i was always in the loop. The app provided timely information that influence my trading decisions.' },
  { name: 'Om Dongare', text: 'A truly beginner-friendly app for options trading. I’ve used several platforms, but Samco gives the most detailed and easy-to-understand coverage of equity, index, and currency options. It’s made trading feel much more approachable.' },
  { name: 'Hiya', text: 'I’ve tried several trading apps, but Samco stands out with its seamless experience and trustworthy market updates. It really helped me trade with confidence.' },
  { name: 'Gurav Verma', text: 'A go-to trading app for staying informed. The real-time news alerts from Samco have been a game-changer for how I track and respond to market developments.' },
  { name: 'Chandan Singh', text: 'A trustworthy share market app that delivers accurate real-time market data. Samco’s updates help me understand market trends and make better trading decisions.' },
  { name: 'Kusum', text: 'Best stock market app that’s really helped me stay on top of the market. The real-time info and alerts make it easier to make smart investment decisions.' },
]

const FAQ = [
  { q: 'What is a Demat Account?', a: 'A Demat (dematerialised) account holds your shares and securities in electronic form. Instead of physical certificates, everything you buy — stocks, ETFs, bonds, mutual funds — is credited to your Demat account and debited when you sell.' },
  { q: 'Benefits of a Demat Account', a: 'Safe electronic storage with no risk of theft or damage, faster settlement of trades, easy transfer of securities, automatic credit of corporate benefits like dividends, bonuses and splits, and access to everything from a single account.' },
  { q: 'Trading and Investment Options Available With Your SAMCO Demat Account', a: 'With your SAMCO account you can invest in Equity, Futures & Options, Commodities, Currency, ETFs, IPOs, Mutual Funds and US Stocks — along with scientific stock recommendations for every investing style.' },
  { q: 'Things to Know Before Opening a Demat Account', a: 'Keep your PAN, Aadhaar (linked to your mobile number), a cancelled cheque or bank statement and your signature ready. Review the brokerage, AMC and other charges, and make sure your nominee details are up to date.' },
  { q: 'Ace the Index with Your SAMCO Demat Account', a: 'Trade index options and futures with powerful tools like Option Store, strategy builders, payoff charts and real-time Greeks — all designed to help you make informed decisions in the index market.' },
]

function ReviewCarousel() {
  const perView = useResponsiveScale(4, 1, 1024)
  const pages = REVIEWS.length - perView + 1
  const [i, setI] = useState(0)
  useEffect(() => { setI(0) }, [perView])
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % pages), 4000)
    return () => clearInterval(t)
  }, [pages])

  return (
    <>
      <div className="overflow-hidden px-1 py-1">
        <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${(i * 100) / perView}%)` }}>
          {REVIEWS.map((r, k) => (
            <div key={r.name} className="shrink-0 px-[10px]" style={{ width: `${100 / perView}%` }}>
              <figure className="h-full min-h-[380px] sm:min-h-[430px] rounded-[36px] sm:rounded-[48px] bg-white border border-slate-200 px-6 sm:px-8 pt-6 pb-8 sm:pb-10">
                <figcaption className="flex items-center gap-4 sm:gap-5 text-[21px] sm:text-[25px] font-bold text-black min-w-0">
                  <Avatar i={k} size={58} className="shrink-0" /> <span className="truncate">{r.name}</span>
                </figcaption>
                <blockquote className="mt-7 sm:mt-9 text-[17px] sm:text-[20px] leading-[1.6] text-[#1D5EF0]">{r.text}</blockquote>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-9 flex justify-center gap-2">
        {Array.from({ length: pages }).map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-3 rounded-full transition-all ${k === i ? 'w-9 bg-[#1D5EF0]' : 'w-3 bg-slate-300'}`} />
        ))}
      </div>
    </>
  )
}

export default function DematPage({ onStartKyc }) {
  const [faq, setFaq] = useState(null)
  const scale = useResponsiveScale(1.0, 0.78, 1280)

  return (
    <div className="bg-[#E8EAEE] overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_45%_0%,#1a2f8a_0%,transparent_70%),linear-gradient(180deg,#040A1E_0%,#0c1a5c_50%,#1a3aa8_100%)] text-white">
        <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-8 sm:pt-10">
          <a href="#/" aria-label="Back to home" className="inline-block sm:scale-[1.18] origin-left"><Logo /></a>
        </div>
        <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-10 sm:pt-14 pb-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_500px] gap-10 xl:gap-14 items-start">
          <div className="pt-2 sm:pt-6 min-w-0">
            <h1 className="text-[34px] sm:text-[50px] xl:text-[58px] font-semibold leading-[1.28]">
              Open Free Trading &amp;<br className="hidden sm:block" /> Demat Account with <span className="text-[#C7D2FE]">Samco</span>
            </h1>
            <p className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[20px] sm:text-[26px] xl:text-[30px]">
              {['Equity', 'Options', 'Futures', 'ETF'].map((t, k) => (
                <span key={t} className="flex items-center gap-3 sm:gap-4">{k > 0 && <span className="w-2.5 h-2.5 rounded-full border-2 border-white/80" />}{t}</span>
              ))}
            </p>
            <div className="mt-9 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 xl:gap-7 max-w-[920px]">
              <div className="rounded-[24px] border border-white/40 px-5 xl:px-7 py-6 text-center">
                <div className="text-[44px] xl:text-[52px] font-semibold leading-none">₹0</div>
                <p className="mt-4 text-[17px] xl:text-[20px] text-white/90 leading-snug">A/c Opening, AMC*, IPO &amp; Mutual Funds</p>
              </div>
              <div className="rounded-[24px] border border-white/40 px-5 xl:px-7 py-6 text-center">
                <div className="text-[44px] xl:text-[52px] font-semibold leading-none">₹20*</div>
                <p className="mt-4 text-[17px] xl:text-[20px] text-white/90 leading-snug">Brokerage on all trades</p>
              </div>
              <div className="relative rounded-[24px] border-2 border-[#4F9DFF] shadow-[0_0_24px_rgba(79,157,255,.35)] px-5 py-6 text-center">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#E0ECFF] border border-[#4F9DFF] px-3 py-0.5 text-[15px] xl:text-[17px] font-semibold text-[#1D4ED8]">Limited Offer</span>
                <div className="text-[44px] xl:text-[52px] font-semibold leading-none">Free</div>
                <p className="mt-4 text-[17px] xl:text-[20px] text-white/90 leading-snug">Recommendations valid till 31st December 2026.</p>
              </div>
            </div>
            <p className="mt-6 text-[15px] sm:text-[16px] text-white/60">*₹0 AMC applicable for the first year only.</p>
          </div>
          <LeadCard onStartKyc={onStartKyc} />
        </div>

        {/* How to open */}
        <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pb-20 sm:pb-24">
          <h2 className="text-center text-[32px] sm:text-[46px] xl:text-[50px] font-semibold">How to Open a Demat Account</h2>
          <ol className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7">
            {STEPS.map(({ icon: Icon, title, desc }, k) => (
              <li key={title} className="relative glass-dark rounded-[28px] p-6 sm:p-7 hover:-translate-y-1 transition min-w-0">
                <span className="absolute top-6 right-7 text-[36px] xl:text-[40px] font-bold text-white/10 tabular">0{k + 1}</span>
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white flex items-center justify-center"><Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#1D4ED8]" strokeWidth={1.6} /></span>
                <h3 className="mt-6 text-[20px] sm:text-[22px] font-semibold">{title}</h3>
                <p className="mt-3 text-[16px] sm:text-[18px] text-white/80 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents required */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#2f7dff_0%,#1d5ef0_35%,#1435b8_60%,#0a1a5c_100%)] text-white">
        <Dunes />
        <div className="relative max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[132px] py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-12 items-center">
          <div className="min-w-0">
            <h2 className="text-[32px] sm:text-[48px] xl:text-[54px] font-semibold leading-[1.35] max-w-[760px]">Documents Required for a Demat Account</h2>
            <ul className="mt-10 sm:mt-12 space-y-10 sm:space-y-14">
              {DOCS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-5 sm:gap-7">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl bg-white flex items-center justify-center"><Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#1D4ED8]" strokeWidth={1.6} /></span>
                  <div className="min-w-0">
                    <h3 className="text-[22px] sm:text-[28px] xl:text-[31px] font-semibold">{title}</h3>
                    <p className="mt-2 text-[16px] sm:text-[20px] xl:text-[22px] text-white/90">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden md:block mx-auto" style={{ width: 300 * scale * 1.48, height: 620 * scale * 1.1 }}>
            <div className="absolute right-0 top-0"><Phone scale={scale} time="12:11"><USPicksScreen /></Phone></div>
            <div className="absolute left-0 top-[18%]"><Phone scale={scale * 0.85} time="12:11"><OrderScreen /></Phone></div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 sm:py-20">
        <h2 className="text-center text-[32px] sm:text-[48px] xl:text-[54px] font-bold text-[#1D5EF0] px-4">What Our Clients Say</h2>
        <div className="max-w-[1760px] mx-auto px-5 md:px-12 xl:px-[104px] mt-10 sm:mt-12"><ReviewCarousel /></div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0335D6] rounded-t-[48px] sm:rounded-t-[80px] text-white">
        <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-16 sm:pt-24 pb-20 sm:pb-24">
          <h2 className="text-center text-[34px] sm:text-[54px] font-medium">Know more about Demat Account</h2>
          <ul className="mt-8">
            {FAQ.map(({ q, a }, k) => {
              const on = faq === k
              return (
                <li key={q} className="border-b border-white/25">
                  <button onClick={() => setFaq(on ? null : k)} aria-expanded={on} className="w-full flex items-center justify-between gap-6 py-7 text-left text-[19px] sm:text-[22px] font-medium">
                    {q}
                    <Plus className={`w-8 h-8 shrink-0 font-light transition-transform duration-300 ${on ? 'rotate-45' : ''}`} strokeWidth={1.2} />
                  </button>
                  <Collapse open={on}>
                    <p className="pb-7 pr-12 text-[18px] sm:text-[19px] leading-relaxed text-white/85">{a}</p>
                  </Collapse>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  )
}
