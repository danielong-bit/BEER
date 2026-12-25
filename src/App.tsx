import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteDataProvider, useSiteData, ExperienceCategory } from './context/SiteDataContext';
import { ResilientImage } from './components/ResilientImage';
import { EventsShowcase } from './components/EventsShowcase';
import { NightlifeBentoGrid } from './components/NightlifeBentoGrid';
import { BeerScrollStage } from './components/BeerScrollStage';
import { CustomerHighlightsMarquee } from './components/CustomerHighlightsMarquee';
import { BookingConcierge } from './components/BookingConcierge';
import { AdminDashboard } from './components/AdminDashboard';
import {
  ChristmasAtmosphere,
  SnowCapRidge,
  HeaderFairyLights,
  XMAS_FOOTER_IMAGE,
} from './components/ChristmasAtmosphere';
import {
  MapPin,
  Phone,
  MessageCircle,
  SlidersHorizontal,
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  Navigation,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Beer,
  Sparkles,
  Mic2,
  CircleDot,
  Utensils,
  Calendar,
} from 'lucide-react';


const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.47-.14-2.44 0-4.12 1.49-4.12 4.23v2.37H7.43v3.2h2.77V21h3.3z" />
  </svg>
);

function StorefrontContent() {
  const {
    data,
    lang,
    setLang,
    tabTotalRM,
    tabCount,
    selectBookingPreset,
    setIsAdminOpen,
    toastMessage,
    showToast,
  } = useSiteData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [autoIsOpen, setAutoIsOpen] = useState<boolean | null>(null);
  const [klTimeStr, setKlTimeStr] = useState<string>('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [locationView, setLocationView] = useState<'photo' | 'map'>('photo');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Live KL clock & auto open/closed calculation (15:30 - 02:00 MYT)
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
          `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        );
        setAutoIsOpen(totalMinutes >= 930 || totalMinutes < 120);
      } catch {
        setAutoIsOpen(null);
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const isOpenNow =
    data.venue.statusOverride === 'open'
      ? true
      : data.venue.statusOverride === 'closed'
      ? false
      : autoIsOpen;

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % data.gallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + data.gallery.length) % data.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, data.gallery.length, closeLightbox]);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(data.venue.address);
    setCopiedAddress(true);
    showToast(lang === 'zh' ? '地址已复制' : 'Address copied');
    window.setTimeout(() => setCopiedAddress(false), 2200);
  };

  const activeEventsCount = (data.events || []).filter((e) => e.active).length;

  const navItems: [string, string][] =
    lang === 'zh'
      ? [
          ...(activeEventsCount > 0 ? [['活动', '#events'] as [string, string]] : []),
          ['体验', '#experience'],
          ['冰啤', '#menu'],
          ['实景', '#gallery'],
          ['口碑', '#reviews'],
          ['位置', '#visit'],
        ]
      : [
          ...(activeEventsCount > 0 ? [['Events', '#events'] as [string, string]] : []),
          ['Vibes', '#experience'],
          ['Beer', '#menu'],
          ['Gallery', '#gallery'],
          ['Reviews', '#reviews'],
          ['Visit', '#visit'],
        ];

  const heroQuickZones: {
    id: ExperienceCategory;
    zh: string;
    en: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'vip-pr', zh: '美女 PR', en: 'VIP PR', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'karaoke', zh: '开放麦', en: 'Karaoke', icon: <Mic2 className="w-3.5 h-3.5" /> },
    { id: 'snooker', zh: '霓虹桌球', en: 'Snooker', icon: <CircleDot className="w-3.5 h-3.5" /> },
    { id: 'buffet', zh: '自助包场', en: 'Buffet', icon: <Utensils className="w-3.5 h-3.5" /> },
  ];

  const waDirectUrl = `https://wa.me/${data.venue.whatsappNumber.replace(/[^0-9]/g, '')}`;
  const framing = data.heroFraming || { x: 56, y: 22, scale: 1.04 };

  return (
    <div className="min-h-screen bg-[#070605] text-[#FAF6F0] pb-20 md:pb-0">
      {/* ALWAYS-ON ZERO-LAG CHRISTMAS SNOWFALL & FLYING SANTA */}
      <ChristmasAtmosphere />

      {/* FLOATING APPLE-STYLE GLASS NAVIGATION WITH FROST & SNOW CAP */}
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
        <div className="relative max-w-[1280px] mx-auto glass-nav frost-corners rounded-2xl px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-4">
          <SnowCapRidge />
          <HeaderFairyLights />
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0"
            aria-label={data.venue.name}
          >
            <img
              src={data.assets.logo}
              alt="Wonderful 9"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-xs font-medium text-[#CBBBA8]"
            aria-label="Primary navigation"
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="hover:text-[#F0B857] transition-colors py-1"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {data.venue.facebookUrl && (
              <a
                href={data.venue.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[#FAF6F0]/[0.06] hover:bg-[#1877F2]/20 text-[#CBBBA8] hover:text-[#60A5FA] transition-colors"
                title="Facebook"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="px-2.5 py-1.5 rounded-xl bg-[#FAF6F0]/[0.06] hover:bg-[#FAF6F0]/12 text-[11px] font-mono font-semibold text-[#CBBBA8] hover:text-[#FAF6F0] transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              {lang === 'zh' ? 'EN' : '中文'}
            </button>

            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="p-2 rounded-xl bg-[#FAF6F0]/[0.06] hover:bg-[#F0B857]/20 text-[#CBBBA8] hover:text-[#F0B857] transition-colors cursor-pointer"
              title={lang === 'zh' ? '店长后台' : 'Admin Studio'}
              aria-label="Admin Studio"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 btn-gold rounded-xl text-xs font-semibold"
            >
              <span>{lang === 'zh' ? '订台' : 'Book'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="md:hidden p-2 rounded-xl bg-[#FAF6F0]/[0.06] text-[#FAF6F0] cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden mt-2 max-w-[1280px] mx-auto glass-nav rounded-2xl p-3 space-y-1"
            >
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FAF6F0]/[0.06] text-sm font-medium text-[#FAF6F0]"
                >
                  <span>{label}</span>
                  <ArrowRight className="w-4 h-4 text-[#F0B857]" />
                </a>
              ))}
              {data.venue.facebookUrl && (
                <a
                  href={data.venue.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1877F2]/15 text-sm font-medium text-[#93C5FD]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FacebookIcon className="w-4 h-4" />
                    <span>Facebook</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
                </a>
              )}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* FULL-BLEED CINEMATIC HERO WITH BOSS-ADJUSTABLE FRAMING */}
        <section
          id="top"
          className="relative min-h-[88vh] sm:min-h-[92vh] flex items-end overflow-hidden pt-28 pb-10 sm:pb-14"
        >
          {/* Full-Bleed Real Venue Photography with Boss X/Y/Zoom Controls */}
          <div className="absolute inset-0 bg-[#070605] overflow-hidden">
            <ResilientImage
              src={data.assets.heroMain}
              alt={data.venue.name}
              className="w-full h-full object-cover transition-transform duration-300"
              style={{
                objectPosition: `${framing.x}% ${framing.y}%`,
                transform: `scale(${framing.scale})`,
                transformOrigin: `${framing.x}% ${framing.y}%`,
              }}
            />
            {/* Balanced Scrim: Keeps Storefront Signboard Crisp on Top, High-Contrast Text on Bottom */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#070605]/48 to-[#070605]/18"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#070605]/70 via-[#070605]/25 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            <div className="max-w-3xl space-y-5">
              {/* Live Venue Status + Active Party Pill */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="flex flex-wrap items-center gap-2"
              >
                <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FAF6F0]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOpenNow ? 'bg-[#6CD17D] animate-pulse' : 'bg-[#F0B857]'
                      }`}
                    />
                    {isOpenNow
                      ? lang === 'zh'
                        ? '营业中'
                        : 'OPEN NOW'
                      : lang === 'zh'
                      ? '15:30 营业'
                      : 'OPENS 3:30 PM'}
                  </span>
                  <span className="text-[#FAF0E0]/20">·</span>
                  <span className="font-mono text-[#F0B857]">
                    {data.venue.hoursDisplay} {klTimeStr ? `(${klTimeStr})` : ''}
                  </span>
                  <span className="hidden sm:inline text-[#FAF0E0]/20">·</span>
                  <span className="hidden sm:inline text-[#CBBBA8]">
                    Metro Prima, Kepong
                  </span>
                </div>

                {activeEventsCount > 0 && (
                  <a
                    href="#events"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F0B857]/20 hover:bg-[#F0B857]/30 backdrop-blur-md border border-[#F0B857]/55 text-xs font-semibold text-[#F9E3A6] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#F0B857]" />
                    <span>
                      {lang === 'zh'
                        ? '12/24 圣诞 · 12/31 跨年派对'
                        : 'Dec 24 Xmas · Dec 31 NYE 2027'}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                )}
              </motion.div>

              {/* Bold Minimalist Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06 }}
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.1] text-[#FAF6F0]"
              >
                {lang === 'zh' ? (
                  <>
                    今晚不赶时间
                    <span className="block bg-gradient-to-r from-[#F9E3A6] via-[#F0B857] to-[#D48E2B] bg-clip-text text-transparent mt-1.5">
                      冰啤 · PR · 唱 K · 桌球
                    </span>
                  </>
                ) : (
                  <>
                    Make Tonight Yours
                    <span className="block bg-gradient-to-r from-[#F9E3A6] via-[#F0B857] to-[#D48E2B] bg-clip-text text-transparent mt-1.5">
                      Beer · VIP PR · KTV · Snooker
                    </span>
                  </>
                )}
              </motion.h1>

              {/* Live Promo Tag */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12 }}
                className="text-xs sm:text-sm font-medium text-[#E5D5C0]"
              >
                {lang === 'zh' ? data.promoBannerZh : data.promoBannerEn}
              </motion.div>

              {/* Primary Interactive Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="flex flex-wrap items-center gap-2.5 pt-1"
              >
                <a
                  href="#reserve"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gold rounded-2xl text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'zh' ? '立即订台' : 'Book Table'}</span>
                </a>
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 glass-pill hover:border-[#F0B857]/60 rounded-2xl text-xs sm:text-sm font-medium text-[#FAF6F0] transition-colors"
                >
                  <Beer className="w-4 h-4 text-[#F0B857]" />
                  <span>{lang === 'zh' ? '冰啤菜单' : 'Beer Menu'}</span>
                </a>
                <a
                  href={data.venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 glass-pill hover:border-[#F0B857]/60 rounded-2xl text-xs sm:text-sm font-medium text-[#CBBBA8] hover:text-[#FAF6F0] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#F0B857]" />
                  <span>{lang === 'zh' ? '导航' : 'Map'}</span>
                </a>
              </motion.div>

              {/* Interactive 1-Tap Zone Shortcut Pills */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="flex flex-wrap items-center gap-2 pt-3"
              >
                {heroQuickZones.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => selectBookingPreset(z.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0]/[0.07] hover:bg-[#F0B857] border border-[#FAF6F0]/12 hover:border-[#F0B857] text-xs font-medium text-[#FAF6F0] hover:text-[#070605] transition-all cursor-pointer"
                  >
                    {z.icon}
                    <span>{lang === 'zh' ? z.zh : z.en}</span>
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 1: UPCOMING FESTIVE EVENTS (CHRISTMAS & NYE 2027) */}
        <EventsShowcase />

        {/* SECTION 2: FULL-BLEED INTERACTIVE BENTO NIGHTLIFE SHOWCASE */}
        <NightlifeBentoGrid />

        {/* SECTION 3: PHOTOREALISTIC BEER TAP & LIVE TABLE TAB BUILDER */}
        <BeerScrollStage />

        {/* SECTION 4: INSIDE WONDERFUL 9 GALLERY */}
        <section
          id="gallery"
          className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
        >
          <div className="flex items-center justify-between gap-4 mb-7">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
              {lang === 'zh' ? '店内实景' : 'Inside Wonderful 9'}
            </h2>
            <span className="font-mono text-xs text-[#8A7B6C]">
              {data.gallery.length} {lang === 'zh' ? '张实拍' : 'Photos'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {data.gallery.map((item, idx) => {
              const title = lang === 'zh' ? item.titleZh : item.titleEn;
              const caption = lang === 'zh' ? item.captionZh : item.captionEn;
              return (
                <figure
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative aspect-[4/3] rounded-[26px] overflow-hidden cursor-pointer border border-[#FAF0E0]/10 hover:border-[#F0B857]/55 transition-all m-0 bg-[#110D0A]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070605]/90 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-5">
                    <div className="font-display text-lg font-semibold text-[#FAF6F0]">
                      {title}
                    </div>
                    <div className="text-xs text-[#CBBBA8] mt-0.5">{caption}</div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: SOCIAL PROOF MARQUEE */}
        <CustomerHighlightsMarquee />

        {/* SECTION 6: INTERACTIVE BOOKING CONCIERGE */}
        <BookingConcierge />

        {/* SECTION 7: LOCATION & LIVE MAP */}
        <section
          id="visit"
          className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
              {lang === 'zh' ? '门店位置' : 'Find Us'}
            </h2>

            <div className="flex items-center gap-1 p-1 glass-pill rounded-2xl self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setLocationView('photo')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  locationView === 'photo'
                    ? 'btn-gold font-semibold'
                    : 'text-[#CBBBA8] hover:text-[#FAF6F0]'
                }`}
              >
                {lang === 'zh' ? '实景' : 'Photo'}
              </button>
              <button
                type="button"
                onClick={() => setLocationView('map')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  locationView === 'map'
                    ? 'btn-gold font-semibold'
                    : 'text-[#CBBBA8] hover:text-[#FAF6F0]'
                }`}
              >
                {lang === 'zh' ? '地图' : 'Map'}
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[#0B0907]">
              {locationView === 'photo' ? (
                <ResilientImage
                  src={data.assets.visitStorefront}
                  alt={data.venue.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <iframe
                  title="Wonderful 9 Map"
                  src={data.venue.embedMapUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-mono text-[#F0B857]">
                    MRT Metro Prima (3m) · AEON Kepong
                  </div>
                  <div className="font-display text-xl font-semibold text-[#FAF6F0] mt-1">
                    {data.venue.shortAddress}
                  </div>
                  <p className="text-xs text-[#8A7B6C] mt-1">{data.venue.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="p-3 rounded-2xl bg-[#0B0907] border border-[#FAF0E0]/[0.08]">
                    <div className="text-[10px] text-[#8A7B6C]">
                      {lang === 'zh' ? '营业时间' : 'HOURS'}
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-semibold text-[#FAF6F0] mt-0.5">
                      {data.venue.hoursDisplay}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#0B0907] border border-[#FAF0E0]/[0.08]">
                    <div className="text-[10px] text-[#8A7B6C]">
                      {lang === 'zh' ? '楼层' : 'FLOOR'}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F0B857] mt-0.5">
                      {lang === 'zh' ? '46-1 二楼' : '1st Floor'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={data.venue.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 rounded-xl btn-gold text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={data.venue.wazeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-4 rounded-xl glass-pill hover:border-[#F0B857]/60 text-xs font-semibold text-[#FAF6F0] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#F0B857]" />
                    <span>Waze</span>
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="py-2.5 rounded-xl bg-[#0B0907] border border-[#FAF0E0]/10 hover:border-[#F0B857]/50 text-xs text-[#CBBBA8] hover:text-[#FAF6F0] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedAddress ? (
                      <Check className="w-3.5 h-3.5 text-[#6CD17D]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{lang === 'zh' ? '复制' : 'Copy'}</span>
                  </button>
                  <a
                    href={`tel:${data.venue.phoneInt}`}
                    className="py-2.5 rounded-xl bg-[#0B0907] border border-[#FAF0E0]/10 hover:border-[#F0B857]/50 text-xs text-[#CBBBA8] hover:text-[#FAF6F0] inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F0B857]" />
                    <span>{lang === 'zh' ? '致电' : 'Call'}</span>
                  </a>
                  <a
                    href={waDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-xl bg-[#0B0907] border border-[#FAF0E0]/10 hover:border-[#25D366]/60 text-xs text-[#6CD17D] inline-flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  {data.venue.facebookUrl && (
                    <a
                      href={data.venue.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 rounded-xl bg-[#0B0907] border border-[#FAF0E0]/10 hover:border-[#1877F2]/60 text-xs text-[#60A5FA] inline-flex items-center justify-center gap-1.5"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* LUXURY DARK-GOLD CHRISTMAS FOOTER */}
      <footer className="relative border-t border-[#FAF0E0]/12 overflow-hidden bg-[#070605]">
        <SnowCapRidge className="!inset-x-0" />

        {/* Panoramic Luxury Christmas Trees & Gift Boxes Backdrop */}
        <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
          <img
            src={XMAS_FOOTER_IMAGE}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-bottom opacity-65 sm:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070605] via-[#070605]/55 to-[#070605]/80" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 85% at 50% 50%, rgba(7,6,5,0.82) 0%, rgba(7,6,5,0.18) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <img
              src={data.assets.logo}
              alt="Wonderful 9"
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_4px_20px_rgba(240,184,87,0.35)]"
            />
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border-[#F0B857]/35 text-[11px] font-medium text-[#F9E3A6]">
              <span>🎄</span>
              <span>
                {lang === 'zh'
                  ? 'Merry Christmas · 圣诞与跨年欢聚 Wonderful 9'
                  : 'Merry Christmas & Happy 2027 · Wonderful 9'}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="#events"
                className="px-4 py-2 rounded-xl btn-gold text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{lang === 'zh' ? '12/24 圣诞 · 12/31 跨年' : 'Xmas & NYE Parties'}</span>
              </a>
              <a
                href={`tel:${data.venue.phoneInt}`}
                className="px-4 py-2 rounded-xl glass-pill hover:border-[#F0B857]/60 font-mono text-xs text-[#FAF6F0] transition-colors"
              >
                {data.venue.phoneDisplay}
              </a>
              {data.venue.facebookUrl && (
                <a
                  href={data.venue.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl glass-pill hover:border-[#1877F2]/70 text-xs font-medium text-[#93C5FD] hover:text-[#BFDBFE] inline-flex items-center gap-1.5 transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-[#FAF0E0]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#CBBBA8]/80">
            <span>© {new Date().getFullYear()} {data.venue.name}</span>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#F0B857] hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '店长后台' : 'Admin Studio'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* FLOATING LIVE TABLE TAB DOCK (Desktop) */}
      <AnimatePresence>
        {tabCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-40 glass-nav rounded-full pl-5 pr-2 py-2 items-center gap-4 border-[#F0B857]/40"
          >
            <div className="flex items-center gap-2 text-xs">
              <Beer className="w-4 h-4 text-[#F0B857]" />
              <span className="font-mono font-semibold text-[#FAF6F0]">{tabCount}</span>
              <span className="text-[#8A7B6C]">·</span>
              <span className="font-mono font-bold text-[#F0B857]">RM{tabTotalRM}</span>
            </div>
            <a
              href="#reserve"
              className="px-4 py-2 rounded-full btn-gold text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>{lang === 'zh' ? '去订台' : 'Reserve'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING BACK TO TOP */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 w-11 h-11 rounded-full glass-nav flex items-center justify-center text-[#F0B857] hover:border-[#F0B857] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* MOBILE STICKY BOTTOM ACTION BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-15 bg-[#070605]/92 backdrop-blur-xl border-t border-[#FAF0E0]/10 px-3 py-2 flex items-center gap-2">
        <a
          href={`tel:${data.venue.phoneInt}`}
          className="px-4 h-full rounded-xl glass-pill text-xs font-medium text-[#FAF6F0] flex items-center justify-center gap-1.5 shrink-0"
        >
          <Phone className="w-3.5 h-3.5 text-[#F0B857]" />
          <span>{lang === 'zh' ? '致电' : 'Call'}</span>
        </a>
        <a
          href="#reserve"
          className="flex-1 h-full rounded-xl btn-gold text-xs font-semibold flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>
            {tabCount > 0
              ? `${lang === 'zh' ? '确认订台' : 'Book'} · RM${tabTotalRM}`
              : lang === 'zh'
              ? 'WhatsApp 订台'
              : 'Book Table'}
          </span>
        </a>
      </div>

      {/* FULLSCREEN GALLERY LIGHTBOX */}
      <AnimatePresence>
        {lightboxIdx !== null && data.gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[190] bg-black/92 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full space-y-3"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#0B0907] border border-[#FAF0E0]/15">
                <ResilientImage
                  src={data.gallery[lightboxIdx].image}
                  alt={
                    lang === 'zh'
                      ? data.gallery[lightboxIdx].titleZh
                      : data.gallery[lightboxIdx].titleEn
                  }
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 text-white hover:text-[#F0B857] cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
                {data.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + data.gallery.length) % data.gallery.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white hover:text-[#F0B857] cursor-pointer"
                      aria-label="Previous"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % data.gallery.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white hover:text-[#F0B857] cursor-pointer"
                      aria-label="Next"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between px-2">
                <div>
                  <div className="font-display text-lg font-semibold text-[#FAF6F0]">
                    {lang === 'zh'
                      ? data.gallery[lightboxIdx].titleZh
                      : data.gallery[lightboxIdx].titleEn}
                  </div>
                  <div className="text-xs text-[#CBBBA8]">
                    {lang === 'zh'
                      ? data.gallery[lightboxIdx].captionZh
                      : data.gallery[lightboxIdx].captionEn}
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8A7B6C]">
                  {lightboxIdx + 1} / {data.gallery.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className="fixed bottom-20 md:bottom-6 left-4 md:left-6 z-[250] rounded-2xl btn-gold px-4 py-2.5 text-xs font-semibold shadow-2xl flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ADMIN STUDIO */}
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
