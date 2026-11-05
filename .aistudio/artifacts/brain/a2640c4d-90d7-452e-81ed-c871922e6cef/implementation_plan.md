# Wonderful 9 Nightlife & Lounge Experience + Live CMS Dashboard

An editorial, high-craft redesign of the Wonderful 9 Restaurant & Cafe digital storefront inspired by **taste-skill**, **finesse-skill**, and **Motionsite AI**, combining an interactive scrollytelling beer pour and bottle parallax showcase, a dedicated Bento experience grid for **VIP PR Hostesses (美女 PR)**, **Championship Snooker**, and **Open Mic Karaoke**, and a passcode-protected **Admin Studio Dashboard** for editing prices, packages, and photos in real time.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural and product choices have been confirmed from your answers and are locked in for implementation:

- **Confirmed Decision 1 — Admin Dashboard & Persistence**: **Local Browser Storage with Admin Passcode**. All edits to beer package prices, brand availability, VIP PR / event highlights, and gallery/section images are stored in a structured `localStorage` store with instant preview, image upload/URL replacement, and one-click JSON export/reset.
- **Confirmed Decision 2 — Motionsite-Inspired Beer Scrollytelling**: **Interactive Scrollytelling Beer Pour & Bottle Parallax**. As visitors scroll from the Hero into the Beer & Tower Showcase, an interactive sticky stage animates a golden draft pour with rising effervescence, rising foam head, and parallax bottle/tower cards synchronized to scroll progress.
- **Confirmed Decision 3 — Nightlife Experience Architecture**: **Dedicated Asymmetric Bento Showcase with Direct Booking**. A curated Bento layout highlights **美女 PR / VIP Hostess Companionship & Party Hosting**, **Neon Snooker Frames**, **Open Mic Live Karaoke**, and **Late-Night Buffet & Private Events**, each with direct one-click pre-filled WhatsApp booking triggers.

---

### 1. Overview & Core Concept

- **What It Does**: Transforms Wonderful 9's site into a kinetic, high-taste late-night hospitality showcase in Metro Prima, Kepong. Visitors experience tactile beer scrollytelling, explore curated nightlife zones (VIP PR hostesses, snooker, open mic karaoke, and late-night dining), build or select drink packages, and send structured WhatsApp table/PR reservations. Venue managers can unlock an integrated **Admin Studio** to update beer prices, toggle stock status, and swap images on the fly.
- **Target Audience / Persona**:
  - *Nightlife Guests & Groups*: Friends, birthday parties, and corporate groups in Kuala Lumpur looking for late-night beer towers, lively PR company, snooker matches, and open-mic singing until 2:00 AM.
  - *Venue Owner / Floor Manager*: Needs a fast, zero-friction workbench to adjust bucket/combo/carton pricing, add seasonal beer promos, and update venue photography without touching code.
- **Key Value**: Elevates brand perception from a static menu page to an immersive nocturnal brand register while giving the business complete self-service control over pricing and visual assets.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Arrival & Kinetic Hero**: Visitors land on a dramatic split-screen nocturnal hero featuring real-time Kuala Lumpur opening status (`3:30 PM – 2:00 AM`), bilingual switcher (`中文 / EN`), and an interactive draft beer glass/bottle visual that responds to cursor tilt and initial scroll.
  2. **Scrollytelling Beer Pour & Package Selector**: Scrolling into the signature drinks section pins an interactive visual pour gauge—liquid amber fills the glass with rising carbonation bubbles and creamy foam as the user scrolls through Tiger, Carlsberg, Heineken, and Guinness packages (`1 Bucket`, `2 Buckets`, `1 Carton`). Clicking any package pre-selects it in the reservation builder.
  3. **Bento Nightlife Showcase (美女 PR · Snooker · Open Mic)**: An asymmetric 12-column Bento grid where guests explore the four pillars of Wonderful 9:
     - *01. 美女 PR & VIP Party Hosting*: Featured marquee span with atmosphere photography, group table hospitality details, and a direct `"Book VIP PR Table"` action.
     - *02. Open Mic Karaoke Stage*: Big-screen live mic experience with song-request vibe and stage booking.
     - *03. Neon Snooker Lounge*: Well-maintained tables for friendly frames over cold beer.
     - *04. Private Buffet & Birthday Takeovers*: Custom catering and full-room arrangements.
  4. **Interactive Reservation & Package Builder**: Guests pick their date, time, party size, preferred experience (`VIP PR Table`, `Karaoke Zone`, `Snooker Side`, or `Standard Dining`), and optional pre-selected beer package, generating a rich WhatsApp message in Chinese or English.
  5. **Admin Studio Workbench (`工作台`)**: Accessed via the subtle manager lock control in the footer (passcode default: `8888`). Opens a structured SaaS-grade workbench drawer/view with tabs for **Beer Menu & Pricing**, **Nightlife & PR Cards**, and **Gallery & Hero Images** (supporting both direct file upload to Data URL and custom image URLs, plus a `"Reset to Defaults"` safeguard).

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: **Nocturnal Amber Editorial & Kinetic Craft** (synthesizing `taste-skill` art direction and `finesse-skill` brand/commerce registers). Deep roasted-malt obsidian surfaces, warm brass/amber liquid highlights, crimson seal accents, and crisp hairline grid architecture.
  - *Color Palette & Mood* (60-30-10 Discipline):
    - **60% Dominant Neutral Canvas**: Deep Malt Obsidian (`#0A0807`) and Charcoal Velvet (`#120E0C`).
    - **30% Structural Surfaces & Typography**: Warm Parchment (`#F5EDE2`) for high-contrast light menu ledger sections, Smoked Espresso (`#1A1411`) for Bento cards, Muted Barley (`#A6998A`) for secondary prose, and subtle hairline dividers (`rgba(245, 237, 226, 0.12)`).
    - **10% Accent Budget**: Draft Gold Amber (`#E5A93C`) for liquid physics and primary interactive highlights, paired with Crimson Seal (`#D84231`) for primary reservation conversion triggers.
  - *Typography & Hierarchy* (2+1 Font Rule):
    - **Display Face**: `Fraunces` (Expressive high-contrast editorial serif) paired with `Noto Serif SC` for Chinese display headlines (`clamp(2.5rem, 4.5vw, 4.25rem)`, `text-wrap: balance`).
    - **Body & UI Face**: `Plus Jakarta Sans` paired with `PingFang SC` / `Microsoft YaHei` for clean bilingual legibility (`15px–16px`, line-height `1.65`).
    - **Data & Pricing Numerals**: `JetBrains Mono` with strict `font-variant-numeric: tabular-nums` for all RM beer pricing columns, timestamps, and dashboard inputs.
  - *Component Styling & Layout*:
    - **Top Bar Contract**: Strict single-row, 3-zone header (`Brand Wordmark/Logo` — `4 concise single-line nav links + bilingual toggle` — `1 Primary "Book a Table" CTA`).
    - **Zero-Pill Discipline**: All section kickers, experience tags, and metadata use clean unboxed typography with `·` or `/` separators and editorial numbering (`01. VIP PR Lounge`, `02. Open Mic Karaoke`, `03. Snooker Club`).

- **Interactive Feedback & Motion**:
  - **Scroll-Linked Beer Physics**: Smooth `requestAnimationFrame` scroll progress drives the SVG/Canvas golden beer level, foam head expansion, and rising micro-bubbles using compositor-friendly transforms (`transform`, `opacity`).
  - **Micro-Interactions**: Card hover image scale (`scale(1.03)` over `500ms cubic-bezier(0.16, 1, 0.3, 1)`), instant toast confirmation when prices or images are saved in the Admin Dashboard, and immediate package badge attachment when clicking a beer row.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Scroll-Driven SVG/Canvas Beer Pour vs. Heavy Video Sequence**
  - *Chosen Approach*: Custom interactive SVG/Canvas liquid pour and rising effervescence engine paired with parallax bottle/mug cards.
  - *Why*: Delivers 60fps zero-latency responsiveness on both desktop and mobile browsers without multi-megabyte video buffering or frame stutter, while dynamically reflecting the currently highlighted beer brand's color tone (golden lager for Tiger/Carlsberg/Heineken vs. ruby-black stout with creamy tan head for Guinness).
  - *Alternatives Considered*: Pre-rendered MP4 scroll-scrubbing (rejected due to mobile iOS frame-seeking lag and heavy bandwidth).

- **Decision 2: Passcode-Protected LocalStorage CMS with File Upload & Reset**
  - *Chosen Approach*: Client-side reactive store backed by `localStorage` with passcode gate (`8888`), supporting inline RM price editing, brand row addition/removal, and image replacement via either local file upload (`FileReader` base64 Data URL) or image path/URL.
  - *Why*: Matches your preference for zero external database setup while providing immediate live preview across the entire site and a one-click reset to factory assets.

---

### 4. Technical Architecture & Data Strategy

- **Architecture & Component Diagram**:

```
┌────────────────────────────────────────────────────────────────────────────┐
│                   SiteDataStore (React Context + localStorage)             │
│  • Drinks Menu (Brand, 1 Bucket, 2 Buckets, 1 Carton, Stout/Lager style)   │
│  • Experience Bento Data (VIP PR, Karaoke, Snooker, Buffet - ZH & EN)      │
│  • Visual Assets Map (Hero, Bento Cards, Gallery, Group Feature Images)    │
│  • Selected Booking Package & Experience State                             │
└───────────────────┬────────────────────────────────────┬───────────────────┘
                    │                                    │
                    ▼                                    ▼
┌───────────────────────────────────────┐  ┌─────────────────────────────────┐
│       Public Nightlife Storefront     │  │   Admin Studio Workbench (CMS)  │
│                                       │  │                                 │
│  ├─ TopBar (3-Zone Contract + ZH/EN)  │  │  ├─ Passcode Gate Modal (8888)  │
│  ├─ KineticHero (Live KL Open Status) │  │  ├─ Price & Menu Matrix Editor  │
│  ├─ BeerScrollStage (Motionsite Pour  │  │  │   (Add/Edit/Delete + Tabular)│
│  │   & Interactive Package Picker)    │  │  ├─ Bento & PR Content Editor   │
│  ├─ NightlifeBentoGrid                │  │  ├─ Visual Asset Manager        │
│  │   ├─ 01. VIP PR Hostess Spotlight  │  │  │   (Upload File / URL / Reset)│
│  │   ├─ 02. Open Mic Karaoke Stage    │  │  └─ Export / Factory Reset Bar  │
│  │   ├─ 03. Neon Snooker Lounge       │  └─────────────────────────────────┘
│  │   └─ 04. Group Buffet & Birthdays  │
│  ├─ EditorialGallery (Masonry Grid)   │
│  └─ WhatsAppBookingEngine             │
│      (Syncs Selected Beer & PR Zone)  │
└───────────────────────────────────────┘
```

- **Data Model & State**:
  - `DrinkPackage`: `{ id, brand, style: 'lager' | 'stout', bucket1: string, bucket2: string, carton: string | null, badgeZh?: string, badgeEn?: string, featured?: boolean }`
  - `BentoExperience`: `{ id, index: '01' | '02' | '03' | '04', category: 'pr' | 'karaoke' | 'snooker' | 'buffet', image: string, titleZh, titleEn, subtitleZh, subtitleEn, bodyZh, bodyEn, ctaZh, ctaEn }`
  - `SiteAssets`: `{ heroMain, heroInset, groupBuffet, gallery1, gallery2, gallery3 }`
  - `BookingDraft`: `{ name, phone, party, date, time, zone: 'vip-pr' | 'karaoke' | 'snooker' | 'dining', selectedDrink?: string, note }`

- **Interactive Component & State Mapping**:
  - **BeerScrollStage**: Tracks section scroll ratio (`0.0` to `1.0`) and active beer brand tab (`Tiger`, `Carlsberg`, `Heineken`, `Guinness`). Switching to `Guinness` transitions the animated liquid from golden lager (`#E5A93C`) to dark ruby stout (`#1C120E`) with a dense nitrogen-style cream head. Clicking `"Select for Table"` attaches that beer package to `BookingDraft.selectedDrink` and smoothly scrolls to `#reserve`.
  - **NightlifeBentoGrid**: Clicking any Bento card CTA (e.g., `"预约美女 PR 桌位 / Book VIP PR Table"`, `"预约桌球 / Reserve Snooker"`, `"点歌留座 / Book Karaoke Table"`) sets `BookingDraft.zone` and scrolls to the reservation form with that experience pre-selected.
  - **Admin Studio Workbench**: Unlocks with passcode `8888`. Mutates `SiteDataStore` in real time, persists to `localStorage` under `wonderful9_cms_v1`, validates numeric/RM formatting, handles image file-to-DataURL conversion with safe size checks, and provides an instant `"Reset to Default"` button.
