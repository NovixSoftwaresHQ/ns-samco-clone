# Project Specification: Samco Trading App Landing Page Clone

## 1. Project Overview & Tech Stack

Build a pixel-accurate, responsive, and interactive clone of the **Samco Trading App** landing page based on the provided reference screenshots.

* **Recommended Stack:** React (Next.js or Vite) + Tailwind CSS + Lucide React (for icons) + Framer Motion (optional, for smooth carousel/tab transitions).
* **Design Aesthetic:** Modern Fintech UI alternating between deep navy/midnight blue gradient sections (`#050C24` to `#0B2265`) and crisp off-white/ice-blue light sections (`#F4F7FE` and `#EBEEF5`).
* **Typography:** `Plus Jakarta Sans` or `Inter` (Google Fonts). Clean geometric sans-serif with tight tracking on large headings (`-0.02em`) and tabular numbers (`tabular-nums`) for stock prices and pricing figures.

---

## 2. Design System & Color Palette

### Colors

* **Primary Brand Blue:** `#2563EB` / `#1D4ED8` (Buttons, active tabs, highlights)
* **Primary Button Gradient:** `linear-gradient(135deg, #2B6EF2 0%, #1749C6 100%)` with subtle outer glow `0 4px 14px rgba(37, 99, 235, 0.4)`
* **Dark Section Background (Hero, Why Samco, App Download Banner):** Radial/linear deep navy gradient from `#040A1E` to `#0D256E` with faint starry/particle dots in the Hero section.
* **Dark Glass Cards:** `rgba(255, 255, 255, 0.05)` with `1px solid rgba(255, 255, 255, 0.12)` border and `backdrop-filter: blur(12px)`.
* **Light Section Background:** `#F3F6FC` / `#FFFFFF`
* **Footer Background:** `#EBEEF5` (Cool light slate-gray) with thin `#CBD5E1` horizontal dividers.
* **Text Colors:**
  * Dark Mode Primary: `#FFFFFF`
  * Dark Mode Secondary: `#94A3B8` / `#CBD5E1`
  * Light Mode Primary: `#1E293B` (Headings), `#0F172A`
  * Light Mode Secondary: `#475569` / `#64748B`
  * Accent Blue Text: `#1E40AF` / `#2563EB`
* **Positive / Profit Green:** Text `#059669` / `#10B981`, Badge Background `#ECFDF5` / `#D1FAE5`, Border `#A7F3D0`
* **Samco Prime Gold Gradient:** `linear-gradient(180deg, #FFF3B8 0%, #E5B54F 50%, #9E6F1E 100%)`

---

## 3. Section-by-Section Architecture & Content

### A. Sticky Floating Navigation Bar

* **Layout:** Floating pill container (`max-width: 1280px`, `border-radius: 9999px`, `margin: 16px auto`), dark translucent background (`rgba(15, 23, 42, 0.75)` with `backdrop-blur-md` and `1px solid rgba(255,255,255,0.1)`).
* **Left:**
  * Logo: Custom SVG icon + bold white text `SAMCO` with smaller subtext `TRADING APP ▶` below it.
* **Center Links:**
  * `• Our Research` (Active state: glowing blue dot + `#60A5FA` text)
  * `Products` (White text, hover `#60A5FA`)
  * `Pricing`
  * `Partners`
* **Search Input:**
  * Pill-shaped outline input (`border: 1px solid rgba(255,255,255,0.25)`, `border-radius: 9999px`), magnifying glass icon + placeholder `"Search for Stock"`.
* **Right Actions:**
  * Primary CTA Pill: `"Open Demat Account"` (Solid bright blue gradient `#2563EB`, white bold text).
  * Secondary CTA Pill: `"Login"` (Blue gradient pill with subtle border glow).
  * Hamburger Menu Icon (`3 horizontal lines`, right-aligned).

---

### B. Hero Section (Dark Navy Space Gradient)

* **Layout:** 2-Column split (`50%` Left content / `50%` Right overlapping smartphone mockups). Subtle white/blue starfield particle specks scattered across the dark blue background.
* **Left Column:**
  * **Top Badge:** Pill (`rgba(255,255,255,0.08)`): `"One App, Multiple Markets"`
  * **H1 Headline (48px–56px, Bold, White):** `Invest in Indian & US Markets with Scientific Recommendations`
  * **Subheadline (18px, `#CBD5E1`):** `US Stocks, Indian Stocks, Mutual Funds, ETFs, IPOs.`
  * **Lead Capture Input Bar:**
    * Dark translucent pill container (`border: 1px solid rgba(255,255,255,0.2)`).
    * Prefix badge: `+91` inside a circular dark pill.
    * Input field: `"Enter Mobile No"`
    * Submit button: Circular/pill blue gradient button with right arrow (`→`).
  * **Disclaimer (12px, `#94A3B8`):** `By proceeding, you agree to our Privacy Policy and Terms and Conditions.` (Underlined links).
  * **Trust Badges Row (Bottom):**
    * Blue shield checkmark icon + `"Trusted by 5.5 Lakh+ Investors"`
    * Vertical divider `|`
    * Gold star icon + `"Rated 4.5/5 by 1M+ users"`
* **Right Column (Dual Overlapping iPhone Mockups):**
  * **Back Phone (Left, slightly higher):**
    * Dark mode UI showing `"John Doe"` profile pill, `"Net Worth $1000.72"`, `"Day's Profit $0.19"`.
    * Section `"ALL RECOMMENDATIONS"` -> `"US Equity"`, horizontal cards (`90 Days`, `6 Month`, `1 Year`).
    * **Floating Glass Pill Overlay (Bottom Left of Phone):** US Flag icon + `"US Stock Market"` / `"Night - 8:00 PM"`.
  * **Front Phone (Right, slightly lower):**
    * Shows `"John Doe"`, `"Your Net Worth ₹9,85,899.70"`, `"Day's Profit ₹1,534.77"`.
    * White bottom sheet with `"Apply IPO (1 Live IPO - Apply Now !)"`, `"Best Picks for You"`, `"US ETF for 90 Days >"`, `"BUY NOIL ₹18.88 +0.29 (0.02%)"` with sparkline chart and `"58.9%"` green circular badge.
    * **Floating Glass Pill Overlay (Top Right of Phone):** India Flag icon + `"Indian Stock Market"` / `"Day - 9:15 AM"`.

---

### C. Section 2: Top Recommendation for You (Light Section)

* **Container:** Rounded top corners (`border-top-left-radius: 24px`, `border-top-right-radius: 24px`) overlapping the bottom edge of the Hero section on a `#F4F7FE` background.
* **Header:**
  * H2: `<span class="text-blue-700">Top Recommendation</span> for you`
  * Subtitle: `"Get daily stock recommendations for Intraday, Options and Long Term picks with detailed analysis reports."`
* **Interactive Market Switcher Toggle:**
  * Centered pill container (`background: #FFFFFF`, `border: 1px solid #E2E8F0`, `padding: 4px`, `border-radius: 9999px`).
  * Tab 1 (Active): `[🇮🇳 Flag] Indian Stock Market` (Dark royal blue pill `#1E3A8A`, white text).
  * Tab 2 (Inactive): `[🇺🇸 Flag] US Stock Market` (Transparent background, dark slate text).
  * *Behavior:* Clicking toggles between Indian Stock cards (`₹` currency) and US Stock cards (`$` currency).
* **Horizontal Stock Cards Carousel (With Left/Right Circular Arrow Buttons):**
  * **Card 1 (Unlocked - Blue border highlight `#60A5FA`):**
    * Header: Blue circle avatar `A` | Green pill `Buy` | `AETHER-EQ` | Subtitle: `Aether Industries Limited`
    * Metrics Rows:
      * `Entry`: `₹1,688.0`
      * `Rev. Target`: `₹2,101.5`
      * `Rev. SL`: `₹1,772.4`
    * Highlight Box (Soft green `#ECFDF5` with border `#A7F3D0`): `Target Profit` (left) | `24.50%` (right, bold green).
    * Footer: Green dot `• Recommended on 30 Oct 2026`
  * **Card 2 (Unlocked - Blue border highlight `#60A5FA`):**
    * Header: Blue circle avatar `S` | Green pill `Buy` | `SHYAMME...` | Subtitle: `Shyam Metalics And Energy Limited`
    * Metrics: `Entry: ₹1,314.4` | `Rev. Target: ₹1,636.4` | `Stoploss: ₹1,157.6`
    * Highlight Box: `Target Profit` | `24.50%`
    * Footer: Green dot `• Recommended on 13 Nov 2026`
  * **Cards 3, 4, 5 (Locked State):**
    * Header Box (Light gray-blue `#F1F5F9`): Circular white badge with Amber Lock icon + `"Unlock all recommendations"`
    * Card 3 Metrics: `Entry: ₹2,181.7` | `Rev. Target: ₹2,716.2` | `Rev. SL: ₹2,290.8` | `Target Profit: 24.50%` | `Recommended on 28 Sep 2026`
    * Card 4 Metrics: `Entry: ₹10,148.5` | `Rev. Target: ₹12,634.3` | `Stoploss: ₹8,937.8` | `Target Profit: 24.49%` | `Recommended on 18 Nov 2026`
* **Bottom CTA Button:**
  * Centered blue gradient pill button with lock icon: `"🔒 Unlock all Recommendations now"`

---

### D. Section 3: Investing Made Easy with Samco (Interactive Product Tabs)

* **Background:** Soft ice-blue diagonal gradient (`#E8F0FE` to `#F8FAFC`).
* **Layout:** 2-Column (`55%` Left content / `45%` Right Phone Mockup).
* **Left Column:**
  * H2 (44px, Bold): `Investing Made Easy with <span class="text-blue-600">Samco</span>`
  * **Interactive Feature Pills (Wrap Grid):**
    * Row 1: `Samco App` (Active: light blue fill `#DBEAFE`, blue border `#93C5FD`, blue text), `Samco Web` (White pill), `Samco Options Trading` (White pill)
    * Row 2: `Samco + Trading View`, `Margin Trading Facility`, `Trade API`
    * Row 3: `RankMF`
  * **Dynamic Description Text:** `"Get equity, options, futures & ETF recommendations with full rationale, smart execution, live alerts & risk control—all on the Samco App."` (Updates smoothly if user clicks different product pills).
  * **Bottom Trust Row:**
    * Green shield checkmark + `SEBI Registered`
    * Blue users icon + `5.5 Lakh+ Investors`
* **Right Column:**
  * Large iPhone mockup showing `"John Doe"`, `"Net Worth $1000.72"`, `"Day's Profit $0.19"`, `"Best Picks for You"`, `"US ETF for 90 Days >"`, `"BUY IONL GRANITESHARES 2X LON... $18.88 +0.29 (0.02%)"` with blue line chart.

---

### E. Section 4: "Why Samco?" (Dark Navy Showcase)

* **Background:** Deep midnight navy `#03091E` to `#081B54` with subtle radial glow behind the phones.
* **Section Header (Centered):**
  * H2 (44px, White): `Why Samco?`
  * Subtitle (`#CBD5E1`): `Trade US & Indian Stocks with an All-in-One Stock Recommendation App`

#### Subsection 4.1: US Stocks Recommendations

* **Layout:** Phone Mockup on Left (`40%`), Feature Grid on Right (`60%`).
* **Left Phone:** Shows US Net Worth `$1000.72`, `IONL` stock recommendation card (`Entry $20.64`, `Target $30`, `Stoploss $15`, `58.9% Target Profit Duration 90 days`, dark `"Buy"` button).
* **Right Content:**
  * H3 (32px, White): `US Stocks Recommendations`
  * Description: `"India's first stock broker to offer scientific US stock recommendations, powered by strong research and data-driven insights to help you invest in the US market with confidence."`
  * **2x2 Glassmorphic Feature Cards:**
    1. **Expert US Stock Picks** (Layers icon):
       * Research-backed US stock recommendations
       * Discover short & long-term opportunities
       * Make confident decisions with expert insights
    2. **7000+ US Stocks & ETFs** (Lightbulb icon):
       * Access 7,000+ US stocks and ETFs
       * Build a diversified global portfolio
       * Invest across leading global sectors
    3. **Fractional Share Buying** (Badge check icon):
       * Buy fractional shares of US stocks
       * Start investing with smaller amounts
    4. **Single Platform Advantage** (Bell icon):
       * Trade US and Indian markets in one app
       * Manage your global portfolio easily

#### Subsection 4.2: Indian Stock Recommendations

* **Layout:** Feature Grid on Left (`60%`), Phone Mockup on Right (`40%`).
* **Left Content:**
  * H3 (32px, White): `Indian Stock Recommendations`
  * Description: `"Get expert Indian stock ideas backed by deep research and data-driven insights to help you trade and invest with confidence."`
  * **2x2 Glassmorphic Feature Cards:**
    1. **Expert Stock Picks** (Click/Hand icon):
       * Research-backed stock and derivatives recommendations
       * Discover short & long-term market opportunities
       * Make confident decisions with expert insights
    2. **Recommendations for Every Style** (Chart trend icon):
       * Personalized picks for traders and long-term investors
       * Ideas across equity, options, futures & ETFs
       * Find opportunities that match your investment style
    3. **For Traders & Investors** (Refresh/Users icon):
       * Intraday, options, and futures trading ideas for active traders
       * Long-term stock insights for portfolio building
       * Build a diversified portfolio with expert research
    4. **Smart Diversification** (Sliders/Bar icon):
       * ETF insights to diversify your portfolio
       * Spread risk across sectors and market themes
       * Create a stronger, more balanced portfolio
* **Right Phone:** Shows `"Apply IPO (3 Live IPOs - Apply Now !)"`, `"Discover other recent Ideas"`, `"BUY DRASLTD ₹2,056.70"`, `Entry ₹2,327`, `Target ₹2,724.95`, `Rev SL ₹1,784.9`, `32.5% Target Profit Duration 3 months`, bottom tab bar (`IND`, `Home`, `Watchlist`, `Orders`, `Portfolio`, `Discover`).

---

### F. Section 5: Transparent Pricing & Samco Prime Banner

* **Top Floating Category Strip (Overlaps dark-to-light transition):**
  * White/frosted horizontal scrollable pill container with shadow (`max-width: 1150px`).
  * Pills with icons:
    * `US Stocks` (with dark blue `"NEW"` badge floating on top-right)
    * `Stocks` | `F&O` | `MTF` | `ETF's` | `Mutual Funds` | `Commodity`
* **Section Header:**
  * H2 (42px, Bold): `<span class="text-blue-600">Transparent Pricing,</span> No Hidden Charges`
* **Interactive Market Switcher Toggle:**
  * Same pill toggle: `[🇮🇳 Indian Stock Market]` vs `[🇺🇸 US Stock Market]`.
* **4-Column Pricing Cards Grid:**
  * **When `Indian Stock Market` is selected:**
    1. **Account Opening:** Icon `[→]` | `"Demat, Trading, & Platform Fees"` | Large Price: `₹0`
    2. **AMC:** Icon `[📅]` | `"Account Maintenance Charges for 1st Year"` | Large Price: `₹0`
    3. **Equity Brokerage:** Icon `[%]` | `"0.25%* or ₹20 whichever is lower"` | Large Price: `₹20`
    4. **F&O and Commodity:** Icon `[❐]` | `"Maximum Brokerage Per Order"` | Large Price: `₹20`
  * **When `US Stock Market` is selected:**
    1. **Account Opening:** Icon `[→]` | `"Demat, Trading, & Platform Fees"` | Large Price: `$0`
    2. **AMC:** Icon `[📅]` | `"Account Maintenance Charges for 1st Year"` | Large Price: `$0`
    3. **Tracking Charges:** Icon `[❐]` | `"Track US Stock Prices"` | Large Price: `$0`
    4. **Brokerage\*:** Icon `[%]` | `"0.25% or $0.25 (25 cents) whichever is higher"` | Large Price: `0.25%`
* **Samco PRIME Dark Banner Card:**
  * Container: Pitch black/deep charcoal (`#05070C`) with subtle blue outer glow, `border-radius: 24px`, `padding: 32px 40px`.
  * **Left:**
    * Small white/gold text: `SAMCO` + Gold Crown icon on right
    * Giant metallic gold 3D-styled text: `PRIME`
    * White pill badge next to PRIME: `26 Days Free` + blue info circle icon `ⓘ`
  * **Right (2x2 Checklist with Blue Checkmark Squares):**
    * `☑ India's First Broker to Offer Research-Backed US Stock Recommendations`
    * `☑ Personalised, End-to-End Trade Management Aligned to Your Risk Profile`
    * `☑ Access US & Indian Stock Recommendations in One Unified Plan`
    * `☑ Unlimited Scientific Recommendations with Real-time Entry-to-Exit Signals`
* **Bottom CTA Button:**
  * Centered bright blue pill button: `"Explore Pricing Now"`

---

### G. Section 6: "What our client says" (Testimonials Carousel)

* **Background:** Deep navy gradient (`#040A1E` top to `#0A2472` bottom).
* **Header:**
  * H2 (42px, White/Light Periwinkle `#C7D2FE`): `What our client says`
  * Subtitle (`#CBD5E1`): `More than 500k+ users love their financial journey`
* **Horizontal Cards Carousel (Dark Royal Blue Translucent Cards `#132A6E` with thin border):**
  * **Card 1 (Hiya):**
    * 4.5 Gold Stars (`★★★★☆`)
    * Quote: `"I've tried several trading apps, but Samco stands out with its seamless experience and trustworthy market updates. It really helped me trade with confidence."`
    * Avatar + `Hiya`
  * **Card 2 (Gaurav Varma):**
    * 4.5 Gold Stars (`★★★★☆`)
    * Quote: `"A go-to trading app for staying informed. The real-time news alerts from Samco have been a game-changer for how I track and respond to market developments."`
    * Avatar + `Gaurav Varma`
  * **Card 3 (Chandan Singh):**
    * 4.5 Gold Stars (`★★★★☆`)
    * Quote: `"A trustworthy share market app that delivers accurate real-time market data. Samco's updates help me understand market trends and make better trading decisions."`
    * Avatar + `Chandan Singh`
  * **Card 4 (Kusum):**
    * 4 Gold Stars (`★★★★`)
    * Quote: `"Best stock market app that's helped me stay on top of the market. The real-time info and alerts make it easier to make investment decisions."`
    * Avatar + `Kusum`

---

### H. Section 7: "Samco Making Headlines" & Community Banner

* **Background:** Light ice-blue `#F4F7FE`.
* **Header:**
  * H2 (42px, Bold): `<span class="text-blue-700">Samco</span> Making Headlines`
* **4-Column News Carousel (With Left/Right circular arrows & pagination dots below):**
  * **Card 1:** Logo `moneycontrol` | `"Muted markets, hidden tailwinds: Why H2FY26 could spark a surprise equity revival..."` | Date: `20 Sept 2025`
  * **Card 2:** Logo `moneycontrol` | `"AI Frenzy: Great innovations do not always translate into great investments..."` | Date: `13 Sep 2025`
  * **Card 3:** Logo `moneycontrol` | `"GST 2.0: A long-awaited reset, but more fixes are needed..."` | Date: `7 Sept 2025`
  * **Card 4:** Logo `THE ECONOMIC TIMES` | `"Rising beyond gold's shadow: Silver as a strategic metal of the future..."` | Date: `1 Sept 2025`
  * **Pagination Dots:** Active elongated blue pill (`width: 20px`) + inactive light blue circle.
* **Bottom "Join Our Samco Community" Banner:**
  * Container: Soft periwinkle blue gradient card (`linear-gradient(90deg, #DCE7FE 0%, #C7D9FD 100%)`), `border-radius: 24px`, `padding: 36px 48px`, subtle drop shadow.
  * **Left Side:**
    * Pill badge (`rgba(255,255,255,0.6)`): Green dot `● Official Community`
    * H3 (36px, Bold): `Join Our <span class="text-blue-700">Samco Community</span>` + White pill badge `500+ Members`
    * Description: `"Be a part of a vibrant community where people live the markets! Engage with like-minded users and request features that you want"`
  * **Right Side:**
    * 4 circular user avatars arranged side-by-side with white borders (`48px` diameter each).
    * Below avatars: Solid royal blue pill button `"Join Now →"`

---

### I. Section 8: "Download the Samco App Today!" CTA Banner

* **Background Wrapper:** Light ice-blue `#F4F7FE` (`padding: 48px 24px`).
* **Banner Container:**
  * Rounded dark navy card (`max-width: 1200px`, `margin: 0 auto`, `border-radius: 28px`, `overflow: hidden`).
  * Gradient background: `linear-gradient(125deg, #040B24 0%, #091E5E 65%, #0D2D8A 100%)` with subtle box shadow (`0 20px 40px rgba(4, 11, 36, 0.2)`).
  * 2-Column Layout (`55%` Left Content / `45%` Right Tilted Phone Mockups).
* **Left Column (`padding: 56px`):**
  * **H2 Headline (44px, Bold, White, Tight Line-Height):** `Download the Samco App Today!`
  * **Subtitle (16px, `#CBD5E1`, `max-width: 440px`):** `Experience seamless investing and trading at your fingertips. Stay updated, explore expert recommendations, and manage your portfolio anytime, anywhere.`
  * **App Store Buttons Row (`display: flex; gap: 16px; margin-top: 32px`):**
    * **Google Play Button:** Dark translucent glass pill/rounded-rect (`rgba(255,255,255,0.06)`, `border: 1px solid rgba(255,255,255,0.2)`, `border-radius: 12px`, `padding: 10px 20px`). Multi-color Google Play triangle SVG + `"GET IT ON"` (10px uppercase) / `"Google Play"` (16px bold white).
    * **App Store Button:** Matching glass rounded-rect. White Apple logo SVG + `"GET IT ON"` (10px uppercase) / `"App Store"` (16px bold white).
* **Right Column (Dual Tilted Overlapping iPhones):**
  * **Back Phone (Left, tilted `-6deg`, lower):**
    * Blue gradient splash screen with glowing blue Samco emblem in the center, white text `"SAMCO"`, subtitle `"Trade, Analyse & Improve with Samco Trading App"`, and a white bottom card showing `"John Doe"` (`XSC00101`).
  * **Front Phone (Right, tilted `+6deg`, higher, bleeding off bottom edge):**
    * Shows `"John Doe"`, `"Net Worth $1000.72"`, `"Day's Profit $0.19"`, `"Best Picks for You"`, `"US ETF for 90 Days >"`, `"BUY IONL $18.88 +0.29 (0.02%)"` sparkline chart, `Entry $20.64`, `Target $30`, `Stoploss $15`, `58.9% Target Profit`, dark `"Buy"` button, and bottom tab bar.

---

### J. Section 9: Comprehensive Multi-Column & Regulatory Footer

* **Background:** `#EBEEF5` (Light slate-gray), dark slate text (`#334155`), headings (`#0F172A`), `font-size: 13px`.
* **Container:** `max-width: 1280px`, `margin: 0 auto`, `padding: 64px 24px 32px`.

#### 1. Top 5-Column Directory Grid

* **Column 1: About us**
  * About Samco
  * KMP & AP details
  * Press & media
  * Careers
  * Partners
  * Media kit
* **Column 2: Learn**
  * Stock market library
  * Video library
  * Market outlook
  * Glossary
* **Column 3: Utilities**
  * Explore share price
  * Bhavcopy NSE BSE MCX
  * Explore sectors
  * Explore business house Groups
  * Explore NSE BSE index live prices
* **Column 4: Resources**
  * Trading holidays
  * Fund transfer
  * DP information
  * Circulars
  * Investor charter
  * Complaint disposal data/trend
  * Guidelines & Policies
* **Column 5: Support**
  * Kyc tracking
  * Support articles & tutorials
  * Contact Us

#### 2. Alphabetical Stocks Index Bar

* Separated by top and bottom `1px solid #CBD5E1` horizontal rules (`padding: 16px 0`, `margin-top: 40px`).
* Bold label `Stocks` followed by pipe-separated links: `| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q | R | S | T | U | V | W | X | Y | Z | Others | All Symbols | All Sectors | All Business Groups`

#### 3. Interactive Accordion Pill Row (6 Expandable Pills)

* Horizontal flex row (`justify-content: space-between`, `gap: 12px`, `padding: 24px 0`, bottom border `1px solid #CBD5E1`).
* Each pill has a white/light background, `1px solid #94A3B8` border, `border-radius: 9999px`, `padding: 8px 18px`, dark text on left + circular periwinkle-blue `#818CF8` badge with white `+` icon on right:
  1. `Popular Stocks` `[+]`
  2. `Calculators` `[+]`
  3. `Explore IPO` `[+]`
  4. `Indian Indices` `[+]`
  5. `Downloads` `[+]`
  6. `Stock market info` `[+]`
* *(Interactive requirement: Clicking any pill toggles an expandable drawer below the row showing relevant quick links).*

#### 4. Legal & Compliance Links Strip

* Separated by `|` pipes (`padding: 20px 0`, bottom border `1px solid #CBD5E1`, `font-size: 12px`): `Disclaimer | Terms & conditions | Site Map | NSE | BSE | Privacy policy | RMS policy | GTT Policy | Trust and Security | Attention Investors | Fraud Awareness | MCX | SCORES & SMARTODR | POSH Act | E-voting (CDSL)`

#### 5. Social Media Icons & SEBI Regulatory Disclosures

* **Social Icons Row (`display: flex; gap: 20px; margin: 24px 0`):**
  * Outline dark icons (`20px`): Facebook, X (Twitter), Instagram, LinkedIn, YouTube, Telegram, WhatsApp.
* **Regulatory & Registered Address Text (`font-size: 12px; line-height: 1.8; color: #334155`):**
  * `SAMCO Securities Limited (Formerly known as Samruddhi Stock Brokers Limited) : BSE:EQ,FO,CDS | NSE:CM,FO,CDS | MCX:CO | SEBI Reg. No. INZ000002535`
  * `Depository Participant: CDSL: IN-DP-CDSL-443-2008.`
  * `Samco Securities is registered as a Research Entity under the SEBI (Research Analysts) Regulations, 2014. SEBI Reg.No.- INH000005847.`
  * `Samco Securities Limited is Mutual Fund Distributor registered with AMFI (ARN -120121)`
  * `Registered Address: SAMCO Securities Limited, 1004 - A, 10th Floor, Naman Midtown - A Wing, Senapati Bapat Marg, Prabhadevi, Mumbai - 400 013, Maharashtra, India.`
  * `Investment in securities market are subject to market risks, read all the related documents carefully before investing`
  * `SEBI presents Samajh Se Investing Simple:`
    * `• Understand Before You Invest`
    * `• Choose Regulated Investment Products`
    * `• Start Early, Stay Invested`
    * `• Beware of Investment Frauds`
  * Expandable link: `Read more` (toggles extended statutory disclosures on click).
* **Bottom Copyright Bar (`text-align: center; margin-top: 32px; font-size: 12px`):** `Copyright © 2026 Samco | All Rights Reserved`

---

## 4. Interactive Requirements for Claude

1. **Working Toggles:** Both market toggles (*Top Recommendation* and *Transparent Pricing*) must dynamically swap card data and currency symbols (`₹` vs `$`) on click.
2. **Working Carousels:** Implement functional horizontal scroll / slide buttons (`<` and `>`) for *Top Recommendations* and *Samco Making Headlines*.
3. **Interactive Product Pills:** Clicking any pill in *"Investing Made Easy with Samco"* (`Samco App`, `Samco Web`, `RankMF`, etc.) should highlight the active pill and update the description/mockup state.
4. **Interactive Footer Accordions & "Read more":** Clicking any of the 6 footer pills (`Popular Stocks`, `Calculators`, etc.) or the `Read more` link in the SEBI disclaimer must smoothly expand/collapse content.
5. **Custom SVG Mockups:** Build realistic, high-detail HTML/CSS UI mockups inside CSS iPhone frames (including status bar, Dynamic Island, net worth card, SVG sparkline charts, and bottom tab bars) rather than broken external image links.
6. **Responsive Design:** Ensure all grids collapse cleanly on mobile/tablet viewports (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4` / `lg:grid-cols-5`) while preserving the desktop layout on `1280px+` screens.