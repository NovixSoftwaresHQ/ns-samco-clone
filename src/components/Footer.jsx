import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { Collapse } from './Shared'

const COLUMNS = {
  'About us': ['About Samco', 'KMP & AP details', 'Press & media', 'Careers', 'Partners', 'Media kit'],
  Learn: ['Stock market library', 'Video library', 'Market outlook', 'Glossary'],
  Utilities: ['Explore share price', 'Bhavcopy NSE BSE MCX', 'Explore sectors', 'Explore business house Groups', 'Explore NSE BSE index live prices'],
  Resources: ['Trading holidays', 'Fund transfer', 'DP information', 'Circulars', 'Investor charter', 'Complaint disposal data/trend', 'Guidelines & Policies'],
  Support: ['Kyc tracking', 'Support articles & tutorials', 'Contact Us'],
}

const ACCORDIONS = {
  'Popular Stocks': ['Reliance Industries', 'Tata Motors', 'HDFC Bank', 'Infosys', 'ICICI Bank', 'State Bank of India', 'ITC', 'Bharti Airtel', 'Adani Enterprises', 'Larsen & Toubro', 'Bajaj Finance', 'Hindustan Unilever'],
  Calculators: ['SIP Calculator', 'Brokerage Calculator', 'Margin Calculator', 'Lumpsum Calculator', 'FD Calculator', 'PPF Calculator', 'EMI Calculator', 'Option Value Calculator', 'Income Tax Calculator'],
  'Explore IPO': ['Upcoming IPOs', 'Current IPOs', 'Recently Listed IPOs', 'IPO Allotment Status', 'IPO GMP', 'SME IPOs'],
  'Indian Indices': ['NIFTY 50', 'SENSEX', 'NIFTY BANK', 'NIFTY IT', 'NIFTY NEXT 50', 'NIFTY MIDCAP 100', 'INDIA VIX', 'NIFTY FIN SERVICE'],
  Downloads: ['Account Opening Forms', 'Modification Forms', 'Closure Forms', 'Samco App (Android)', 'Samco App (iOS)', 'Samco Web'],
  'Stock market info': ['Top Gainers', 'Top Losers', '52 Week High', '52 Week Low', 'Most Active Stocks', 'FII / DII Data', 'Market Holidays', 'Bulk & Block Deals'],
}

const LEGAL = ['Disclaimer', 'Terms & conditions', 'Site Map', 'NSE', 'BSE', 'Privacy policy', 'RMS policy', 'GTT Policy', 'Trust and Security', 'Attention Investors', 'Fraud Awareness', 'MCX', 'SCORES & SMARTODR', 'POSH Act', 'E-voting (CDSL)']

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat(['Others', 'All Symbols', 'All Sectors', 'All Business Groups'])

const SOCIAL = [
  ['Facebook', <path key="f" d="M14 8h2V5h-2.5C11 5 10 6.5 10 8.7V10H8v3h2v7h3v-7h2.3l.4-3H13V9c0-.6.4-1 1-1z" />],
  ['X', <path key="x" d="M5 4l6 8-6 8h1.5l5.2-6.9L16 20h4l-6.3-8.4L19.3 4h-1.5l-4.9 6.5L8 4z" />],
  ['Instagram', <g key="i"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="16.6" cy="7.4" r="1" /></g>],
  ['LinkedIn', <g key="l"><rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M7.5 10v6.5M7.5 7.3v.1M11 16.5V10m0 3c0-2 1-3 2.5-3S16 11 16 13v3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></g>],
  ['YouTube', <g key="y"><rect x="3" y="6" width="18" height="12" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10.5 9.5v5l4-2.5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></g>],
  ['Telegram', <path key="t" d="M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l9-6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />],
  ['WhatsApp', <g key="w" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z" strokeLinejoin="round" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" strokeLinejoin="round" /></g>],
]

function PipeList({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-y-2 ${className}`}>
      {items.map((t, i) => (
        <li key={t} className="flex items-center">
          <a href="#" className="hover:text-blue-700 transition-colors">{t}</a>
          {i < items.length - 1 && <span className="mx-3 text-slate-400">|</span>}
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  const [openAcc, setOpenAcc] = useState(null)
  const [readMore, setReadMore] = useState(false)

  return (
    <footer id="contact" className="bg-slatebg text-[#334155] overflow-hidden">
      <div className="max-w-[1720px] mx-auto px-5 md:px-12 xl:px-[104px] pt-16 sm:pt-24 pb-10">
        {/* Directory */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {Object.entries(COLUMNS).map(([head, items]) => (
            <div key={head}>
              <h4 className="text-[20px] font-medium text-[#0F172A]">{head}</h4>
              <ul className="mt-10 space-y-3.5 text-[18px]">
                {items.map((i) => <li key={i}><a href="#" className="hover:text-blue-700 transition-colors">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* Stocks index */}
        <div className="mt-14 border-y border-[#94A3B8]/60 py-8 flex gap-x-8 text-[17px]">
          <span className="font-bold text-[#0F172A] shrink-0">Stocks</span>
          <ul className="flex-1 min-w-0 flex flex-wrap items-center gap-y-2">
            {LETTERS.map((l) => (
              <li key={l} className="flex items-center">
                <span className="mx-2.5 text-slate-500">|</span>
                <a href="#" className="hover:text-blue-700 transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Accordion pills */}
        <div className="border-b border-[#94A3B8]/60 py-9">
          <div className="flex flex-wrap justify-between gap-4">
            {Object.keys(ACCORDIONS).map((k) => {
              const on = openAcc === k
              return (
                <button
                  key={k}
                  onClick={() => setOpenAcc(on ? null : k)}
                  aria-expanded={on}
                  className={`flex items-center gap-5 rounded-full border pl-5 pr-1.5 py-1.5 text-[18px] sm:text-[19px] font-medium transition ${
                    on ? 'border-[#818CF8] bg-white text-[#1E3A8A] shadow' : 'border-[#475569] text-[#0F172A] hover:bg-white/60'
                  }`}
                >
                  {k}
                  <span className={`w-7 h-7 rounded-full bg-[#818CF8] text-white flex items-center justify-center transition-transform duration-300 ${on ? 'rotate-180' : ''}`}>
                    {on ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
              )
            })}
          </div>
          <Collapse open={!!openAcc}>
            {openAcc && (
              <div key={openAcc} className="mt-7 rounded-2xl bg-white/60 border border-white p-6 animate-fadeUp">
                <h5 className="font-semibold text-[#0F172A] text-[17px]">{openAcc}</h5>
                <PipeList items={ACCORDIONS[openAcc]} className="mt-3 text-[16px]" />
              </div>
            )}
          </Collapse>
        </div>

        {/* Legal */}
        <div className="border-b border-[#94A3B8]/60 py-9 text-[17px]">
          <PipeList items={LEGAL} />
        </div>

        {/* Social */}
        <div className="flex flex-wrap gap-6 mt-10">
          {SOCIAL.map(([name, icon]) => (
            <a key={name} href="#" aria-label={name} className="text-[#1E293B] hover:text-blue-700 transition-colors">
              <svg viewBox="0 0 24 24" className="w-9 h-9" fill="currentColor">
                {name === 'Facebook' ? <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />{icon}</> : icon}
              </svg>
            </a>
          ))}
        </div>

        {/* Regulatory */}
        <div className="mt-12 text-[16px] sm:text-[17px] leading-[1.8] text-[#334155]">
          <p>SAMCO Securities Limited (Formerly known as Samruddhi Stock Brokers Limited) : BSE:EQ,FO,CDS | NSE:CM,FO,CDS | MCX:CO | SEBI Reg. No. INZ000002535</p>
          <p>Depository Participant: CDSL: IN-DP-CDSL-443-2008.</p>
          <p>Samco Securities is registered as a Research Entity under the SEBI (Research Analysts) Regulations, 2014. SEBI Reg.No.- INH000005847.</p>
          <p>Samco Securities Limited is Mutual Fund Distributor registered with AMFI (ARN -120121)</p>
          <p>Registered Address: SAMCO Securities Limited, 1004 - A, 10th Floor, Naman Midtown - A Wing, Senapati Bapat Marg, Prabhadevi, Mumbai - 400 013, Maharashtra, India.</p>
          <p>Investment in securities market are subject to market risks, read all the related documents carefully before investing</p>
          <p>SEBI presents Samajh Se Investing Simple:</p>
          <ul className="list-disc pl-8">
            <li>Understand Before You Invest</li>
            <li>Choose Regulated Investment Products</li>
            <li>Start Early, Stay Invested</li>
            <li>Beware of Investment Frauds</li>
          </ul>
          <Collapse open={readMore}>
            <div className="pt-3 space-y-3">
              <p><b>Attention Investors:</b> Prevent unauthorised transactions in your account – update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from the Exchange on your mobile/email at the end of the day. Issued in the interest of investors.</p>
              <p>KYC is a one-time exercise while dealing in securities markets – once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.</p>
              <p>No need to issue cheques by investors while subscribing to IPO. Just write the bank account number and sign in the application form to authorise your bank to make payment in case of allotment. No worries for refund as the money remains in the investor’s account.</p>
              <p>Research services are provided under SEBI (Research Analysts) Regulations, 2014. Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. Past performance is not indicative of future returns.</p>
              <p>US stock investing is facilitated through our overseas partner under the Liberalised Remittance Scheme (LRS) of RBI. Investments in overseas securities are subject to currency, regulatory and market risks.</p>
            </div>
          </Collapse>
          <button onClick={() => setReadMore((r) => !r)} className="mt-2 text-[#0F172A] hover:text-blue-700 font-medium">
            {readMore ? 'Read less' : 'Read more'}
          </button>
        </div>

        <p className="mt-20 text-center text-[16px] sm:text-[17px]">Copyright © 2026 Samco | All Rights Reserved</p>
      </div>
    </footer>
  )
}
