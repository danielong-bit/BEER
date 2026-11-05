import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useSiteData, ExperienceCategory } from '../context/SiteDataContext';
import { ResilientImage } from './ResilientImage';
import { ArrowRight, Check } from 'lucide-react';

export const NightlifeBentoGrid: React.FC = () => {
  const { data, lang, selectedZone, selectBookingPreset } = useSiteData();
  const [activeFilter, setActiveFilter] = useState<'all' | ExperienceCategory>('all');
  const [glowCoords, setGlowCoords] = useState<
    Record<string, { x: number; y: number }>
  >({});

  const filterTabs: { id: 'all' | ExperienceCategory; labelZh: string; labelEn: string }[] = [
    { id: 'all', labelZh: '全部体验', labelEn: 'All' },
    { id: 'vip-pr', labelZh: '01 · 美女 PR', labelEn: '01 · VIP PR' },
    { id: 'karaoke', labelZh: '02 · 开放麦唱 K', labelEn: '02 · Karaoke' },
    { id: 'snooker', labelZh: '03 · 霓虹桌球', labelEn: '03 · Snooker' },
    { id: 'buffet', labelZh: '04 · 包场自助餐', labelEn: '04 · Buffet' },
  ];

  const visibleExperiences =
    activeFilter === 'all'
      ? data.experiences
      : data.experiences.filter((e) => e.category === activeFilter);

  const handleCardPointerMove = (
    id: string,
    e: React.MouseEvent<HTMLElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowCoords((prev) => ({ ...prev, [id]: { x, y } }));
  };

  return (
    <section
      id="experience"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 pb-6 sm:pb-8 border-b border-[#E8D9C5]/10">
        <div className="max-w-2xl">
          <div className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-2 sm:mb-3">
            {lang === 'zh'
              ? '01 · 四大夜生活主场 · NIGHTLIFE EXPERIENCES'
              : '01 · ONE ROOF, FOUR WAYS TO ENJOY THE NIGHT'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold tracking-tight leading-[1.24] text-[#FAF6F0] [text-wrap:balance]">
            {lang === 'zh'
              ? '美女 PR 驻场互动、巨幕开放麦、霓虹桌球与深夜美食'
              : 'Lively PR company, open-mic anthems, snooker frames & late-night feasts'}
          </h2>
        </div>

        <p className="text-xs sm:text-[15px] leading-[1.75] text-[#DECFC0] max-w-md">
          {lang === 'zh'
            ? '点好冰桶啤酒，约上热情的美女 PR 同桌祝酒摇骰，随时上台高歌一曲，或到球台旁切磋一局。'
            : 'Order an ice-cold beer tower, invite our charismatic PR hostesses for dice games and toasts, claim the karaoke mic, or play snooker.'}
        </p>
      </div>

      {/* Horizontally Scrollable Filter Bar on Phone */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-4 sm:py-6">
        <div
          className="flex items-center gap-1.5 p-1.5 earth-pill-surface rounded-2xl overflow-x-auto max-w-full no-scrollbar"
          role="tablist"
          aria-label="Filter nightlife experiences"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'btn-amber-gradient font-semibold'
                    : 'text-[#DECFC0] hover:text-[#FAF6F0]'
                }`}
              >
                {lang === 'zh' ? tab.labelZh : tab.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid: Image on Top (Uncovered), Editorial Content Below */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {visibleExperiences.map((exp, idx) => {
          const isWide = activeFilter !== 'all' ? true : exp.span === 'wide';
          const isSelectedForBooking = selectedZone === exp.category;
          const highlights = lang === 'zh' ? exp.highlightsZh : exp.highlightsEn;
          const pointer = glowCoords[exp.id];

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4, scale: 1.008 }}
              whileTap={{ scale: 0.995 }}
              onMouseMove={(e) => handleCardPointerMove(exp.id, e)}
              className={`${
                isWide ? 'lg:col-span-7' : 'lg:col-span-5'
              } group relative rounded-2xl sm:rounded-3xl bento-tactile-card overflow-hidden flex flex-col ${
                isSelectedForBooking
                  ? '!border-[#E5AC53] shadow-[0_24px_60px_rgba(229,172,83,0.18)]'
                  : ''
              }`}
            >
              {/* Dynamic Pointer-Tracked Inner-Glow Spotlight on Hover */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[5]"
                style={{
                  background: pointer
                    ? `radial-gradient(480px circle at ${pointer.x}px ${pointer.y}px, rgba(229, 172, 83, 0.16), rgba(201, 100, 68, 0.05) 45%, transparent 75%)`
                    : 'radial-gradient(circle at 50% 80%, rgba(229, 172, 83, 0.14), transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* Top Dedicated Visual Frame — 100% Unobstructed Photo */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#120E0B] border-b border-[#E8D9C5]/10">
                <ResilientImage
                  src={exp.image}
                  alt={lang === 'zh' ? exp.titleZh : exp.titleEn}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Subtle bottom edge vignette only for smooth border transition */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#16110D]/80 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Corner Slim Kicker Tag */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-lg bg-[#0D0A08]/80 backdrop-blur-md border border-[#E8D9C5]/15 text-[11px] font-semibold tracking-[0.08em] text-[#E5AC53]">
                    {exp.index} {lang === 'zh' ? exp.kickerZh : exp.kickerEn}
                  </span>

                  {isSelectedForBooking && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#0D0A08]/85 backdrop-blur-md border border-[#E5AC53]/40 inline-flex items-center gap-1 text-[11px] font-semibold text-[#E5AC53] whitespace-nowrap shrink-0">
                      <Check className="w-3 h-3" />
                      {lang === 'zh' ? '已选区域' : 'Selected'}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Dedicated Editorial Content Area (Never covers the image) */}
              <div className="relative z-10 p-5 sm:p-7 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#1B1510] to-[#130E0B]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0] group-hover:text-[#FFFBF5] tracking-tight leading-[1.3] transition-colors">
                    {lang === 'zh' ? exp.titleZh : exp.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#DECFC0] mt-2.5 leading-[1.75]">
                    {lang === 'zh' ? exp.bodyZh : exp.bodyEn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8D9C5]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Unboxed inline metadata highlights */}
                  {highlights && highlights.length > 0 && (
                    <div className="flex flex-wrap items-center gap-y-1 text-xs text-[#DECFC0]">
                      {highlights.map((item, itemIdx) => (
                        <React.Fragment key={itemIdx}>
                          {itemIdx > 0 && (
                            <span className="mx-2 text-[#E5AC53]" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span className="text-[#FAF6F0]/90 font-medium">
                            {item}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => selectBookingPreset(exp.category)}
                    className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold tracking-wide cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'zh' ? exp.ctaZh : exp.ctaEn}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
