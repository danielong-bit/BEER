import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSiteData, SpecialEvent } from '../context/SiteDataContext';
import { ResilientImage } from './ResilientImage';
import {
  Calendar,
  Clock,
  Sparkles,
  Shirt,
  ArrowRight,
  Maximize2,
  X,
  Phone,
} from 'lucide-react';

function getDaysRemaining(dateIso: string): number | null {
  if (!dateIso) return null;
  const target = new Date(`${dateIso}T15:30:00+08:00`).getTime();
  if (!Number.isFinite(target)) return null;
  const diff = target - Date.now();
  if (diff <= 0) return 0;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export const EventsShowcase: React.FC = () => {
  const { data, lang, selectEventBooking } = useSiteData();
  const [posterModal, setPosterModal] = useState<SpecialEvent | null>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!posterModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterModal]);

  const activeEvents = (data.events || []).filter((e) => e.active);
  if (activeEvents.length === 0) return null;

  return (
    <section
      id="events"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-6"
    >
      <div className="flex items-center justify-between gap-4 mb-7">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
            {lang === 'zh' ? '节庆限定派对' : 'Upcoming Parties'}
          </h2>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-pill text-[11px] font-mono text-[#F0B857]">
            <Sparkles className="w-3 h-3" />
            {activeEvents.length} {lang === 'zh' ? '场开放预订' : 'Live'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {activeEvents.map((evt) => {
          const daysLeft = getDaysRemaining(evt.dateIso);
          const title = lang === 'zh' ? evt.titleZh : evt.titleEn;
          const badge = lang === 'zh' ? evt.badgeZh : evt.badgeEn;
          const dateLabel = lang === 'zh' ? evt.dateDisplayZh : evt.dateDisplayEn;
          const timeLabel = lang === 'zh' ? evt.timeZh : evt.timeEn;
          const highlight = lang === 'zh' ? evt.highlightZh : evt.highlightEn;
          const dressCode = lang === 'zh' ? evt.dressCodeZh : evt.dressCodeEn;

          return (
            <motion.article
              key={evt.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="group relative rounded-[28px] overflow-hidden glass-panel border border-[#FAF0E0]/12 hover:border-[#F0B857]/55 transition-all grid grid-cols-1 sm:grid-cols-12"
            >
              {/* Ambient Accent Glow */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity"
                style={{ backgroundColor: evt.accentColor }}
                aria-hidden="true"
              />

              {/* Left Poster Showcase (Click to Zoom Full Poster) */}
              <div
                onClick={() => setPosterModal(evt)}
                className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto sm:min-h-[340px] bg-[#0B0907] overflow-hidden cursor-pointer"
              >
                <ResilientImage
                  src={evt.poster}
                  alt={title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPosterModal(evt);
                  }}
                  aria-label="Zoom poster"
                  className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[#FAF6F0] hover:text-[#F0B857] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Right Structured Action Panel */}
              <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5 relative z-10">
                <div className="space-y-4">
                  {/* Top Badge + Countdown */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border"
                      style={{
                        backgroundColor: `${evt.accentColor}22`,
                        borderColor: `${evt.accentColor}66`,
                        color: '#FAF6F0',
                      }}
                    >
                      {badge}
                    </span>

                    {daysLeft !== null && (
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF6F0]/[0.07] font-mono text-[11px] text-[#F0B857]">
                        {daysLeft === 0
                          ? lang === 'zh'
                            ? '就是今天'
                            : 'TODAY'
                          : lang === 'zh'
                          ? `倒数 ${daysLeft} 天`
                          : `In ${daysLeft}d`}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0] leading-snug">
                    {title}
                  </h3>

                  {/* Crisp Visual Spec Grid */}
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0B0907]/80 border border-[#FAF0E0]/[0.07]">
                      <Calendar className="w-3.5 h-3.5 text-[#F0B857] shrink-0" />
                      <span className="text-[#FAF6F0] font-medium">{dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0B0907]/80 border border-[#FAF0E0]/[0.07]">
                      <Clock className="w-3.5 h-3.5 text-[#F0B857] shrink-0" />
                      <span className="text-[#CBBBA8]">{timeLabel}</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0B0907]/80 border border-[#FAF0E0]/[0.07]">
                      <Sparkles className="w-3.5 h-3.5 text-[#F0B857] shrink-0" />
                      <span className="text-[#FAF6F0]">{highlight}</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0B0907]/80 border border-[#FAF0E0]/[0.07]">
                      <Shirt className="w-3.5 h-3.5 text-[#F0B857] shrink-0" />
                      <span className="text-[#CBBBA8]">Dress Code: {dressCode}</span>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => selectEventBooking(evt)}
                    className="flex-1 py-3 px-4 rounded-xl btn-gold text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{lang === 'zh' ? '预订此派对席位' : 'Book Event Seat'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {evt.secondaryPhone && (
                    <a
                      href={`tel:${evt.secondaryPhone.replace(/[^0-9+]/g, '')}`}
                      title={evt.secondaryPhone}
                      className="p-3 rounded-xl glass-pill hover:border-[#F0B857]/60 text-[#F0B857] transition-colors"
                      aria-label={`Call ${evt.secondaryPhone}`}
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* FULLSCREEN POSTER LIGHTBOX */}
      <AnimatePresence>
        {posterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPosterModal(null)}
            className="fixed inset-0 z-[210] bg-black/92 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full space-y-3"
            >
              <div className="relative rounded-3xl overflow-hidden bg-[#0B0907] border border-[#FAF0E0]/15 max-h-[82vh] flex items-center justify-center">
                <ResilientImage
                  src={posterModal.poster}
                  alt={lang === 'zh' ? posterModal.titleZh : posterModal.titleEn}
                  className="w-full max-h-[82vh] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setPosterModal(null)}
                  className="absolute top-3 right-3 p-2.5 rounded-full bg-black/75 text-white hover:text-[#F0B857] cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = posterModal;
                  setPosterModal(null);
                  selectEventBooking(target);
                }}
                className="w-full py-3.5 rounded-2xl btn-gold text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === 'zh' ? '立即预订此活动' : 'Reserve This Event'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
