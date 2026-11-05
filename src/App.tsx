import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  SiteDataProvider,
  useSiteData,
  ExperienceCategory,
} from './context/SiteDataContext';
import { ResilientImage } from './components/ResilientImage';
import { NightlifeBentoGrid } from './components/NightlifeBentoGrid';
import { BeerScrollStage } from './components/BeerScrollStage';
import { CustomerHighlightsMarquee } from './components/CustomerHighlightsMarquee';
import { AdminDashboard } from './components/AdminDashboard';
import {
  MapPin,
  Phone,
  MessageCircle,
  SlidersHorizontal,
  Menu,
  X,
  ArrowRight,
  Copy,
  Check,
  Maximize2,
} from 'lucide-react';

const PHONE_DISPLAY = '+60 19-954 3513';
const PHONE_INT = '+60199543513';
const EMAIL = 'wonderful9cafe@gmail.com';
const MAPS_URL =
  'https://www.google.com/maps/place/Wonderful+9+Restaurant+%26+Cafe/@3.2158354,101.6368203,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc47c2f6f36f4d:0x526663429a47b53!8m2!3d3.2158354!4d101.6394006!16s%2Fg%2F11ycdkp3qf?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D';
const WHATSAPP_URL = 'https://wa.me/60199543513';

function StorefrontContent() {
  const {
    data,
    lang,
    setLang,
    selectedZone,
    setSelectedZone,
    selectedDrink,
    setSelectedDrink,
    setIsAdminOpen,
    toastMessage,
    showToast,
  } = useSiteData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);
  const [klTimeStr, setKlTimeStr] = useState<string>('');
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);

  // Booking Form controlled state
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [partySize, setPartySize] = useState('4');
  const [bookingDate, setBookingDate] = useState(todayStr);
  const [bookingTime, setBookingTime] = useState('20:30');
  const [bookingNote, setBookingNote] = useState('');
  const [copiedPreview, setCopiedPreview] = useState(false);

  // Real-time Kuala Lumpur clock & opening status (3:30 PM - 2:00 AM)
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kuala_Lumpur',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).formatToParts(now);

        const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
        const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
        const totalMinutes = hour * 60 + minute;

        setKlTimeStr(
          `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} MYT`
        );
        setIsOpenNow(totalMinutes >= 930 || totalMinutes < 120);
      } catch {
        setIsOpenNow(null);
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const zoneLabels: Record<
    ExperienceCategory | 'dining',
    { zh: string; en: string }
  > = {
    'vip-pr': { zh: '美女 PR 派对卡座', en: 'VIP PR Hostess Table' },
    karaoke: { zh: '开放麦巨幕唱 K 区', en: 'Open Mic Karaoke Zone' },
    snooker: { zh: '霓虹桌球畅饮区', en: 'Neon Snooker Lounge' },
    buffet: { zh: '团体自助餐 / 包场派对', en: 'Group Buffet & Private Event' },
    dining: { zh: '标准大厅聚会桌', en: 'Standard Lounge Table' },
  };

  const formattedWhatsAppMessage = useMemo(() => {
    const zoneText = zoneLabels[selectedZone][lang];
    const drinkText = selectedDrink
      ? `${selectedDrink.brand} (${
          lang === 'zh' ? selectedDrink.tierLabelZh : selectedDrink.tierLabelEn
        } - ${selectedDrink.price})`
      : lang === 'zh'
      ? '到店选酒'
      : 'Decide at venue';

    if (lang === 'zh') {
      return [
        '你好 Wonderful 9，我想预订桌位：',
        `姓名：${guestName || '（待填）'}`,
        `电话：${guestPhone || '（待填）'}`,
        `人数：${partySize} 位`,
        `日期：${bookingDate}`,
        `时间：${bookingTime}`,
        `区域偏好：${zoneText}`,
        `预选酒水：${drinkText}`,
        ...(bookingNote.trim() ? [`备注需求：${bookingNote.trim()}`] : []),
      ].join('\n');
    }

    return [
      'Hi Wonderful 9, I would like to reserve a table:',
      `Name: ${guestName || '(Pending)'}`,
      `Phone: ${guestPhone || '(Pending)'}`,
      `Party size: ${partySize} guests`,
      `Date: ${bookingDate}`,
      `Time: ${bookingTime}`,
      `Preferred zone: ${zoneText}`,
      `Pre-selected drinks: ${drinkText}`,
      ...(bookingNote.trim() ? [`Notes: ${bookingNote.trim()}`] : []),
    ].join('\n');
  }, [
    lang,
    selectedZone,
    selectedDrink,
    guestName,
    guestPhone,
    partySize,
    bookingDate,
    bookingTime,
    bookingNote,
  ]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(formattedWhatsAppMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyMessage = () => {
    navigator.clipboard?.writeText(formattedWhatsAppMessage);
    setCopiedPreview(true);
    showToast(
      lang === 'zh' ? '预订信息已复制到剪贴板' : 'Booking details copied to clipboard'
    );
    window.setTimeout(() => setCopiedPreview(false), 2500);
  };

  const navItems =
    lang === 'zh'
      ? [
          ['夜生活体验', '#experience'],
          ['冰啤价格', '#menu'],
          ['顾客好评', '#reviews'],
          ['店内实景', '#gallery'],
          ['门店位置', '#visit'],
        ]
      : [
          ['Experience', '#experience'],
          ['Beer & Menu', '#menu'],
          ['Reviews', '#reviews'],
          ['Gallery', '#gallery'],
          ['Location', '#visit'],
        ];

  return (
    <div className="min-h-screen bg-[#0D0A08] text-[#FAF6F0] pb-16 md:pb-0">
      {/* Slim Top Promotional Strip with Warm Earth Gradient */}
      <div className="bg-gradient-to-r from-[#16110D] via-[#1B1510] to-[#140F0C] border-b border-[#E8D9C5]/10 text-xs">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div className="truncate text-[#DECFC0]">
            {lang === 'zh' ? data.promoBannerZh : data.promoBannerEn}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Bilingual Switcher */}
            <div
              className="flex items-center gap-1.5 text-xs"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('zh')}
                className={`cursor-pointer transition-colors ${
                  lang === 'zh'
                    ? 'text-[#E5AC53] font-semibold'
                    : 'text-[#A69686] hover:text-[#FAF6F0]'
                }`}
              >
                中文
              </button>
              <span className="text-[#E8D9C5]/20" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-[#E5AC53] font-semibold'
                    : 'text-[#A69686] hover:text-[#FAF6F0]'
                }`}
              >
                EN
              </button>
            </div>

            <span className="text-[#E8D9C5]/20" aria-hidden="true">
              ·
            </span>

            {/* Admin Studio Quick Button */}
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs text-[#DECFC0] hover:text-[#E5AC53] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '价格/图片管理' : 'Admin Studio'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-50 bg-[#0D0A08]/90 backdrop-blur-md border-b border-[#E8D9C5]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0"
            aria-label="Wonderful 9 Restaurant & Cafe"
          >
            <img
              src={data.assets.logo}
              alt="Wonderful 9"
              className="h-11 w-auto object-contain"
            />
          </a>

          {/* Zone 2: 4 Concise Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-9 text-sm font-medium text-[#DECFC0]"
            aria-label="Primary navigation"
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="hover:text-[#E5AC53] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action Button (+ Mobile Menu Toggle on small viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap shrink-0"
            >
              {lang === 'zh' ? '立即预订桌位' : 'Book a Table'}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl border border-[#E8D9C5]/15 text-[#FAF6F0] cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-[#140F0C] border-b border-[#E8D9C5]/12 px-6 py-4 space-y-1"
            aria-label="Mobile navigation"
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-[#E8D9C5]/[0.07] text-sm font-medium text-[#FAF6F0]"
              >
                <span>{label}</span>
                <ArrowRight className="w-4 h-4 text-[#E5AC53]" />
              </a>
            ))}
            <div className="pt-3 flex items-center gap-3">
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-3 btn-amber-gradient rounded-xl text-center text-xs font-semibold"
              >
                {lang === 'zh' ? '预订桌位' : 'Book a Table'}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAdminOpen(true);
                }}
                className="py-3 px-4 rounded-xl border border-[#E8D9C5]/15 text-xs text-[#DECFC0]"
              >
                {lang === 'zh' ? '管理后台' : 'Studio'}
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="top"
          className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24"
        >
          {/* Subtle warm earth & burnished gold ambient lighting */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 32%, rgba(229, 172, 83, 0.13), transparent 44%), radial-gradient(circle at 18% 58%, rgba(201, 100, 68, 0.08), transparent 40%)',
            }}
            aria-hidden="true"
          />

          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
              {/* Left Column: High-Contrast Readability & Balanced Proportions (6 cols) */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                {/* Unboxed Regional & Live Time Metadata */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#E5AC53] mb-5"
                >
                  <span>METRO PRIMA · KEPONG</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isOpenNow === null
                      ? lang === 'zh'
                        ? '每日营业 3:30 PM – 2:00 AM'
                        : 'Open Daily 3:30 PM – 2:00 AM'
                      : isOpenNow
                      ? lang === 'zh'
                        ? `营业中 · 至凌晨 2:00 (${klTimeStr})`
                        : `Open Now · Until 2:00 AM (${klTimeStr})`
                      : lang === 'zh'
                      ? `今日下午 3:30 开始营业 (${klTimeStr})`
                      : `Opens at 3:30 PM Today (${klTimeStr})`}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.24] text-[#FAF6F0] [text-wrap:balance]"
                >
                  {lang === 'zh' ? (
                    <>
                      今晚不赶时间，
                      <span className="block bg-gradient-to-r from-[#F3D791] via-[#E5AC53] to-[#D1933B] bg-clip-text text-transparent font-medium mt-2">
                        冰啤、美女 PR 与歌声陪你尽兴
                      </span>
                    </>
                  ) : (
                    <>
                      Make tonight unhurried—
                      <span className="block bg-gradient-to-r from-[#F3D791] via-[#E5AC53] to-[#D1933B] bg-clip-text text-transparent font-medium mt-2">
                        cold beer, lively PR &amp; open mic
                      </span>
                    </>
                  )}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-[15px] sm:text-base text-[#DECFC0] mt-6 max-w-xl leading-[1.85]"
                >
                  {lang === 'zh'
                    ? '位于甲洞 Metro Prima 的深夜聚会主场。无论是点上两桶冰镇生啤、约热情的美女 PR 同桌摇骰祝酒，还是上开放麦高歌一曲、来一局霓虹桌球，这里每天温馨营业至凌晨两点。'
                    : 'Your late-night gathering lounge in Metro Prima, Kepong. Order ice-cold beer buckets, invite our lively PR hostesses to toast and play dice, take the open-mic karaoke stage, or rack up a frame of snooker until 2:00 AM.'}
                </motion.p>

                {/* Primary & Secondary Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.24,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <a
                    href="#reserve"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 btn-amber-gradient rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {lang === 'zh'
                        ? '预订 VIP / 美女 PR 桌位'
                        : 'Book Table or VIP PR'}
                    </span>
                  </a>

                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl earth-pill-surface hover:border-[#E5AC53]/50 hover:text-[#E5AC53] text-[#FAF6F0] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {lang === 'zh' ? '查看桶装酒水单' : 'Explore Beer Packages'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-medium text-[#DECFC0] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-4 h-4 text-[#E5AC53]" />
                    <span>{lang === 'zh' ? 'Google 地图导航' : 'Get Directions'}</span>
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Interactive Parallax Storefront & Nightlife Visual (6 cols) */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-6 relative min-h-[460px] lg:min-h-[520px] flex items-center"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
                  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
                  setHeroTilt({ x, y });
                }}
                onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
              >
                {/* Main Storefront Frame */}
                <div
                  className="w-[84%] ml-auto h-full min-h-[440px] relative rounded-3xl earth-card overflow-hidden transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(${heroTilt.x * 0.5}px, ${
                      heroTilt.y * 0.5
                    }px, 0)`,
                  }}
                >
                  <ResilientImage
                    src={data.assets.heroMain}
                    alt={
                      lang === 'zh'
                        ? 'Wonderful 9 Restaurant & Cafe 门店入口'
                        : 'Wonderful 9 Restaurant & Cafe entrance in Kepong'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A08]/90 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 right-6 text-right">
                    <div className="text-[11px] font-semibold tracking-[0.12em] text-[#E5AC53]">
                      METRO PRIMA · KEPONG
                    </div>
                    <div className="text-xs text-[#FAF6F0]/95 mt-0.5">
                      46-1, Jln Metro Perdana Barat 3
                    </div>
                  </div>
                </div>

                {/* Overlapping Parallax Inset Frame (Snooker & Karaoke) */}
                <div
                  className="w-[46%] aspect-[4/4.5] absolute left-0 bottom-6 z-20 rounded-2xl border-[5px] border-[#0D0A08] bg-[#18130F] shadow-2xl overflow-hidden transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(${-heroTilt.x * 0.9}px, ${
                      -heroTilt.y * 0.9
                    }px, 0)`,
                  }}
                >
                  <ResilientImage
                    src={data.assets.heroInset}
                    alt={
                      lang === 'zh'
                        ? 'Wonderful 9 桌球与开放麦现场'
                        : 'Snooker and Open Mic Karaoke at Wonderful 9'
                    }
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0A08]/90 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 text-[11px] font-semibold tracking-[0.1em] text-[#FAF6F0]">
                    美女 PR · 桌球 · 开放麦
                  </div>
                </div>

                {/* Soft Rounded Seal Badge */}
                <div
                  className="absolute top-5 left-3 z-30 w-20 h-20 rounded-full border border-[#E5AC53]/50 earth-card text-[#E5AC53] flex flex-col items-center justify-center text-center"
                  aria-hidden="true"
                >
                  <span className="text-[9px] font-semibold tracking-widest uppercase">
                    OPEN
                  </span>
                  <strong className="font-display text-2xl font-semibold leading-none my-0.5 text-[#FAF6F0]">
                    7
                  </strong>
                  <small className="text-[9px] font-semibold tracking-widest uppercase">
                    NIGHTS
                  </small>
                </div>
              </motion.div>
            </div>

            {/* Full-Width 4-Column Key Venue Strip Below Hero Split */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.32,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-16 earth-card rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E8D9C5]/10"
            >
              <div className="py-6 px-6 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#E5AC53]">
                  {lang === 'zh' ? '01 · 营业时间' : '01 · Opening Hours'}
                </span>
                <p className="text-sm font-medium text-[#FAF6F0] mt-1.5 font-mono tabular-nums">
                  {lang === 'zh'
                    ? '每日 15:30 – 凌晨 02:00'
                    : 'Daily 3:30 PM – 2:00 AM'}
                </p>
              </div>

              <div className="py-6 px-6 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#E5AC53]">
                  {lang === 'zh' ? '02 · 美女 PR 派对助兴' : '02 · VIP PR Hostesses'}
                </span>
                <p className="text-sm font-medium text-[#FAF6F0] mt-1.5">
                  {lang === 'zh'
                    ? '祝酒摇骰 · 合唱互动 · 商务招待'
                    : 'Toasts, Dice Games & Duets'}
                </p>
              </div>

              <div className="py-6 px-6 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#E5AC53]">
                  {lang === 'zh' ? '03 · 开放麦唱 K & 桌球' : '03 · Karaoke & Snooker'}
                </span>
                <p className="text-sm font-medium text-[#FAF6F0] mt-1.5">
                  {lang === 'zh'
                    ? '巨幕无线双麦 · 专业级霓虹球台'
                    : 'Live Stage Mics & Neon Tables'}
                </p>
              </div>

              <div className="py-6 px-6 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#E5AC53]">
                  {lang === 'zh' ? '04 · 冰桶啤酒特惠' : '04 · Beer Towers & Buckets'}
                </span>
                <p className="text-sm font-medium text-[#FAF6F0] mt-1.5 font-mono tabular-nums">
                  {lang === 'zh'
                    ? '单桶 RM108 起 · 整箱更划算'
                    : 'Buckets from RM108 · Full Cartons'}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 1: ASYMMETRIC BENTO NIGHTLIFE SHOWCASE (PR, KARAOKE, SNOOKER, BUFFET) */}
        <NightlifeBentoGrid />

        {/* SECTION 2: MOTIONSITE-STYLE SCROLLYTELLING BEER POUR & MENU MATRIX */}
        <BeerScrollStage />

        {/* SECTION 3: CONTINUOUS CUSTOMER HIGHLIGHTS MARQUEE */}
        <CustomerHighlightsMarquee />

        {/* SECTION 4: INSIDE WONDERFUL 9 GALLERY */}
        <section
          id="gallery"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E8D9C5]/10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
                {lang === 'zh'
                  ? '04 · 店内实景纪实 · INSIDE THE VENUE'
                  : '04 · INSIDE WONDERFUL 9 · REAL NIGHTS'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.22] text-[#FAF6F0] [text-wrap:balance]">
                {lang === 'zh'
                  ? '真正的 Wonderful 9 夜晚，越夜越有氛围'
                  : 'Warm lights, cold glasses, and a room full of energy'}
              </h2>
            </div>
            <p className="text-[15px] leading-[1.8] text-[#DECFC0] max-w-md">
              {lang === 'zh'
                ? '暖黄入口、霓虹桌球台、开放麦巨幕与热闹碰杯——所有照片均拍摄于甲洞店内真实空间。点击任意照片可放大检视。'
                : 'Photographed inside our real Metro Prima venue. Click any photograph below to inspect full screen.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-12">
            {data.gallery.map((item, idx) => {
              const isTall = idx === 0;
              const title = lang === 'zh' ? item.titleZh : item.titleEn;
              const caption = lang === 'zh' ? item.captionZh : item.captionEn;

              return (
                <figure
                  key={item.id}
                  onClick={() =>
                    setLightboxItem({
                      src: item.image,
                      title,
                      caption,
                    })
                  }
                  className={`${
                    isTall
                      ? 'lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[620px]'
                      : 'lg:col-span-5 min-h-[298px]'
                  } group relative rounded-3xl earth-card-interactive overflow-hidden cursor-pointer flex flex-col justify-end m-0`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0A08]/92 via-[#0D0A08]/30 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#E5AC53] tracking-wider">
                        0{idx + 1} · WONDERFUL 9 KEPONG
                      </div>
                      <figcaption className="font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0] mt-1">
                        {title}
                      </figcaption>
                      <p className="text-xs sm:text-sm text-[#DECFC0] mt-1.5 max-w-lg leading-relaxed">
                        {caption}
                      </p>
                    </div>
                    <span className="p-2.5 rounded-xl bg-[#0D0A08]/80 border border-[#E8D9C5]/15 text-[#FAF6F0] group-hover:border-[#E5AC53] group-hover:text-[#E5AC53] transition-colors shrink-0">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </figure>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: WARM EARTH RESERVATION & PACKAGE BUILDER */}
        <section
          id="reserve"
          className="bg-gradient-to-b from-[#130F0C] via-[#17120E] to-[#110D0A] border-t border-b border-[#E8D9C5]/10 py-20 lg:py-28"
        >
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="earth-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pitch & Live WhatsApp Preview Column (5 cols) */}
              <div className="lg:col-span-5 p-8 sm:p-11 lg:p-14 bg-gradient-to-b from-[#231B15] via-[#1B1510] to-[#140F0C] flex flex-col justify-between text-[#FAF6F0] border-b lg:border-b-0 lg:border-r border-[#E8D9C5]/10">
                <div>
                  <div className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
                    {lang === 'zh'
                      ? '05 · 快速订台与 PR 预约 · TABLE & VIP BOOKING'
                      : '05 · DIRECT WHATSAPP TABLE & PR RESERVATION'}
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.24] [text-wrap:balance]">
                    {lang === 'zh'
                      ? '把今晚最好的位子留给你们'
                      : 'Save the best table for your crew'}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#DECFC0] mt-4 leading-[1.8]">
                    {lang === 'zh'
                      ? '选择您偏好的娱乐区域（美女 PR 卡座、开放麦唱 K、霓虹桌球或团体包场）及预选酒水方案。提交后将直接生成 WhatsApp 预订信息发送至店长。'
                      : 'Select your preferred experience zone (VIP PR Hostess table, Open Mic Karaoke, Snooker, or Group Buffet) and optional drink package. Submitting opens WhatsApp directly with our floor team.'}
                  </p>

                  {/* Live Message Preview Box */}
                  <div className="mt-8 p-5 rounded-2xl bg-[#0E0B08]/90 border border-[#E8D9C5]/12">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E8D9C5]/10">
                      <span className="text-xs font-semibold text-[#E5AC53]">
                        {lang === 'zh'
                          ? '实时预订信息预览'
                          : 'Live WhatsApp Message Preview'}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 text-xs text-[#DECFC0] hover:text-[#E5AC53] cursor-pointer"
                      >
                        {copiedPreview ? (
                          <Check className="w-3.5 h-3.5 text-[#6CD17D]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{lang === 'zh' ? '复制文本' : 'Copy Text'}</span>
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-[#FAF6F0]/95 whitespace-pre-wrap leading-relaxed">
                      {formattedWhatsAppMessage}
                    </pre>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E8D9C5]/10 space-y-2">
                  <a
                    href={`tel:${PHONE_INT}`}
                    className="inline-flex items-center gap-2.5 text-lg font-mono font-semibold text-[#E5AC53] hover:underline tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{PHONE_DISPLAY}</span>
                  </a>
                  <p className="text-xs text-[#DECFC0]">
                    {lang === 'zh'
                      ? '每日营业 · 下午 3:30 – 凌晨 2:00 · 无需在线预付定金'
                      : 'Open daily · 3:30 PM – 2:00 AM · No online prepayment required'}
                  </p>
                </div>
              </div>

              {/* Right Interactive Booking Form (7 cols) */}
              <form
                onSubmit={handleBookingSubmit}
                className="lg:col-span-7 bg-[#1A1410] text-[#FAF6F0] p-8 sm:p-11 lg:p-14 flex flex-col justify-center"
              >
                {/* Step 1: Experience Zone Selector */}
                <div className="mb-7">
                  <label className="block text-xs font-semibold text-[#DECFC0] mb-3">
                    {lang === 'zh'
                      ? '1. 选择预订区域'
                      : '1. Select Experience Zone'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        'vip-pr',
                        'karaoke',
                        'snooker',
                        'buffet',
                        'dining',
                      ] as (ExperienceCategory | 'dining')[]
                    ).map((zoneKey) => {
                      const isSelected = selectedZone === zoneKey;
                      return (
                        <button
                          key={zoneKey}
                          type="button"
                          onClick={() => setSelectedZone(zoneKey)}
                          className={`py-2.5 px-3.5 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer truncate ${
                            isSelected
                              ? 'btn-amber-gradient font-semibold border-transparent'
                              : 'bg-[#120E0B] text-[#DECFC0] border-[#E8D9C5]/12 hover:border-[#E5AC53]/50'
                          }`}
                        >
                          {zoneLabels[zoneKey][lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Optional Pre-selected Beer Package */}
                <div className="mb-7 pb-6 border-b border-[#E8D9C5]/10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#DECFC0]">
                      {lang === 'zh'
                        ? '2. 预选酒水套餐 (可选)'
                        : '2. Pre-selected Drink Package (Optional)'}
                    </span>
                    {selectedDrink && (
                      <button
                        type="button"
                        onClick={() => setSelectedDrink(null)}
                        className="text-xs text-[#E5AC53] hover:underline cursor-pointer"
                      >
                        {lang === 'zh' ? '清除重选' : 'Clear Selection'}
                      </button>
                    )}
                  </div>

                  {selectedDrink ? (
                    <div className="p-3.5 rounded-xl bg-[#120E0B] border border-[#E5AC53]/45 text-[#FAF6F0] flex items-center justify-between gap-4">
                      <span className="text-xs sm:text-sm font-medium">
                        {selectedDrink.brand} ·{' '}
                        {lang === 'zh'
                          ? selectedDrink.tierLabelZh
                          : selectedDrink.tierLabelEn}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#E5AC53] tabular-nums">
                        {selectedDrink.price}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {data.drinks.slice(0, 4).map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() =>
                            setSelectedDrink({
                              brand: d.brand,
                              tierLabelZh: '2 桶组合 (2-Bucket Combo)',
                              tierLabelEn: '2 Buckets Combo',
                              price: d.bucket2,
                            })
                          }
                          className="px-3.5 py-2 rounded-xl bg-[#120E0B] border border-[#E8D9C5]/12 text-xs text-[#DECFC0] hover:border-[#E5AC53] hover:text-[#E5AC53] transition-colors cursor-pointer"
                        >
                          + {d.brand} 2 {lang === 'zh' ? '桶' : 'Buckets'} ({d.bucket2})
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Step 3: Guest Contact & Schedule Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                  <label className="block">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh' ? '您的称呼 *' : 'Your Name *'}
                    </span>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={
                        lang === 'zh' ? '怎么称呼你？' : 'What should we call you?'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm text-[#FAF6F0] placeholder-[#8A7B6D] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh' ? '联系电话 *' : 'Phone Number *'}
                    </span>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder={
                        lang === 'zh' ? '例如 012-345 6789' : 'e.g. 012-345 6789'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#FAF6F0] placeholder-[#8A7B6D] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh' ? '聚会人数 *' : 'Party Size *'}
                    </span>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#FAF6F0] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {lang === 'zh' ? '位宾客' : 'guests'}
                        </option>
                      ))}
                      <option value="12+">
                        12+ ({lang === 'zh' ? '大型派对/包场' : 'Large Group'})
                      </option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh' ? '预订日期 *' : 'Date *'}
                    </span>
                    <input
                      type="date"
                      min={todayStr}
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#FAF6F0] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh' ? '预计到店时间 *' : 'Arrival Time *'}
                    </span>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#FAF6F0] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    >
                      {[
                        '15:30',
                        '16:30',
                        '17:30',
                        '18:30',
                        '19:30',
                        '20:30',
                        '21:30',
                        '22:30',
                        '23:30',
                        '00:30',
                        '01:30',
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="block text-xs font-semibold text-[#DECFC0] mb-2">
                      {lang === 'zh'
                        ? '备注需求（如指定美女 PR 人数、生日布置、桌球台旁座位）'
                        : 'Special Requests (PR hostess count, birthday setup, snooker side)'}
                    </span>
                    <textarea
                      rows={2}
                      value={bookingNote}
                      onChange={(e) => setBookingNote(e.target.value)}
                      placeholder={
                        lang === 'zh'
                          ? '例如：需要 3 位美女 PR 陪侍祝酒、靠近开放麦舞台...'
                          : 'e.g. Requesting 3 PR hostesses for our table, near karaoke stage...'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#110D0A] border border-[#E8D9C5]/15 text-sm text-[#FAF6F0] placeholder-[#8A7B6D] focus:border-[#E5AC53] focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-8 w-full py-4 px-6 rounded-xl btn-amber-gradient text-sm font-semibold flex items-center justify-between cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4" />
                    {lang === 'zh'
                      ? '发送 WhatsApp 预订确认'
                      : 'Send Booking via WhatsApp'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* SECTION 5: VISIT & LOCATION */}
        <section
          id="visit"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[440px] rounded-3xl earth-card overflow-hidden">
              <ResilientImage
                src={data.assets.visitStorefront}
                alt="Wonderful 9 Restaurant & Cafe Storefront"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D0A08]/88 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 flex items-center gap-2.5 text-sm font-medium text-[#FAF6F0]">
                <MapPin className="w-5 h-5 text-[#E5AC53]" />
                <span>46-1, Jln Metro Perdana Barat 3 · Kepong</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
                {lang === 'zh' ? '05 · 门店坐标 · FIND US IN KEPONG' : '05 · FIND US'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.22] text-[#FAF6F0]">
                {lang === 'zh'
                  ? '就在甲洞 Metro Prima 核心街区'
                  : 'Right in the heart of Metro Prima, Kepong'}
              </h2>

              <dl className="mt-8 divide-y divide-[#E8D9C5]/10 border-t border-b border-[#E8D9C5]/10">
                <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold text-[#E5AC53]">
                    {lang === 'zh' ? '门店地址' : 'Address'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#DECFC0] leading-relaxed">
                    46-1, Jln Metro Perdana Barat 3, Taman Usahawan Kepong, 52100 Kuala
                    Lumpur, Malaysia
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold text-[#E5AC53]">
                    {lang === 'zh' ? '营业时间' : 'Opening Hours'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#DECFC0] font-mono tabular-nums">
                    {lang === 'zh' ? '星期一至星期日' : 'Monday to Sunday'} · 3:30 PM –
                    2:00 AM
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold text-[#E5AC53]">
                    {lang === 'zh' ? '订台热线' : 'Direct Call'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-mono tabular-nums">
                    <a
                      href={`tel:${PHONE_INT}`}
                      className="text-[#FAF6F0] underline decoration-[#E8D9C5]/30 hover:text-[#E5AC53]"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold text-[#E5AC53]">
                    {lang === 'zh' ? '电子邮箱' : 'Email'}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-mono">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-[#FAF6F0] underline decoration-[#E8D9C5]/30 hover:text-[#E5AC53]"
                    >
                      {EMAIL}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl btn-amber-gradient text-xs font-semibold"
                >
                  <MapPin className="w-4 h-4" />
                  <span>
                    {lang === 'zh' ? '在 Google 地图打开导航' : 'Open in Google Maps'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsAdminOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl earth-pill-surface text-xs text-[#DECFC0] hover:border-[#E5AC53] hover:text-[#E5AC53] transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>
                    {lang === 'zh'
                      ? '打开价格与图片工作台'
                      : 'Open Price & Image Dashboard'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#E8D9C5]/10 bg-[#0A0806]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 pb-12 border-b border-[#E8D9C5]/[0.08]">
            <div>
              <img
                src={data.assets.logo}
                alt="Wonderful 9 Restaurant & Cafe"
                className="h-14 w-auto object-contain"
              />
              <p className="text-xs text-[#A69686] mt-4">
                {lang === 'zh'
                  ? '冰镇生啤 · 美女 PR 助兴 · 开放麦唱 K · 霓虹桌球 · 聚到凌晨两点'
                  : 'Ice-Cold Beer · VIP PR Hostesses · Open Mic Karaoke · Snooker Until 2 AM'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#DECFC0]">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5AC53]"
              >
                Metro Prima · Kepong
              </a>
              <span className="text-[#E8D9C5]/20" aria-hidden="true">
                ·
              </span>
              <a href={`tel:${PHONE_INT}`} className="font-mono hover:text-[#E5AC53]">
                {PHONE_DISPLAY}
              </a>
              <span className="text-[#E8D9C5]/20" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => setIsAdminOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#E5AC53] font-semibold hover:underline cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>
                  {lang === 'zh'
                    ? '店长后台 (改价/换图)'
                    : 'Manager Dashboard (Edit Prices/Photos)'}
                </span>
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8A7B6D]">
            <p>© {new Date().getFullYear()} Wonderful 9 Restaurant &amp; Cafe.</p>
            <p>46-1, Jln Metro Perdana Barat 3, 52100 Kuala Lumpur</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Action Bar (<= 15% mobile sticky cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#0D0A08]/95 backdrop-blur-md border-t border-[#E8D9C5]/12 grid grid-cols-12 px-2.5 py-1.5 gap-2">
        <a
          href={`tel:${PHONE_INT}`}
          className="col-span-4 rounded-xl earth-pill-surface text-[#FAF6F0] text-xs font-medium flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-[#E5AC53]" />
          <span>{lang === 'zh' ? '电话' : 'Call'}</span>
        </a>
        <a
          href="#reserve"
          className="col-span-8 rounded-xl btn-amber-gradient text-xs font-semibold flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{lang === 'zh' ? 'WhatsApp 预订桌位' : 'Book on WhatsApp'}</span>
        </a>
      </div>

      {/* Lightbox Modal for Gallery Inspection */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[190] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full earth-card rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <ResilientImage
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-black/70 text-white hover:text-[#E5AC53] cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-xl font-semibold text-[#FAF6F0]">
                  {lightboxItem.title}
                </h4>
                <p className="text-xs text-[#DECFC0] mt-1">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="px-4 py-2 rounded-xl border border-[#E8D9C5]/15 text-xs text-[#DECFC0] cursor-pointer"
              >
                {lang === 'zh' ? '关闭' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className="fixed bottom-16 md:bottom-6 right-6 z-[250] rounded-xl btn-amber-gradient px-5 py-3 text-xs font-semibold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Studio Modal Workbench */}
      <AdminDashboard />
    </div>
  );
}

export function App() {
  return (
    <SiteDataProvider>
      <StorefrontContent />
    </SiteDataProvider>
  );
}

export default App;
