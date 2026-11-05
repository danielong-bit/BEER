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
    { id: 'all', labelZh: '全部体验', labelEn: 'All Experiences' },
    { id: 'vip-pr', labelZh: '01 · 美女 PR 助兴', labelEn: '01 · VIP PR Hostess' },
    { id: 'karaoke', labelZh: '02 · 开放麦唱 K', labelEn: '02 · Open Mic Karaoke' },
    { id: 'snooker', labelZh: '03 · 霓虹桌球', labelEn: '03 · Snooker Club' },
    { id: 'buffet', labelZh: '04 · 包场与自助餐', labelEn: '04 · Group Buffet' },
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
      className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32"
    >
      {/* Section Header with High-Contrast Readability & Earth-Tone Balance */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E8D9C5]/10">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
            {lang === 'zh'
              ? '01 · 四大夜生活主场 · NIGHTLIFE EXPERIENCES'
              : '01 · ONE ROOF, FOUR WAYS TO ENJOY THE NIGHT'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.22] text-[#FAF6F0] [text-wrap:balance]">
            {lang === 'zh'
              ? '美女 PR 驻场互动、巨幕开放麦、霓虹桌球与深夜美食'
              : 'Lively PR company, open-mic anthems, snooker frames & late-night feasts'}
          </h2>
        </div>

        <p className="text-[15px] leading-[1.8] text-[#DECFC0] max-w-md">
          {lang === 'zh'
            ? '这里不是匆匆喝完就散场的地方。点好冰桶啤酒，约上热情的美女 PR 同桌祝酒摇骰，随时上台高歌一曲，或到球台旁切磋一局。'
            : 'More than a pub table: order an ice-cold beer tower, invite our charismatic PR hostesses for dice games and toasts, claim the karaoke mic, or settle the score over snooker.'}
        </p>
      </div>

      {/* Smooth Earth-Tone Segmented Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-7">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 earth-pill-surface rounded-2xl"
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
                className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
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

        <div className="text-xs text-[#A69686]">
          {lang === 'zh'
            ? '点击卡片按钮，即可直接锁定对应区域座位'
            : 'Select any zone below to pre-configure your WhatsApp booking'}
        </div>
      </div>

      {/* Asymmetric 12-Column Bento Showcase with Tactile Scale & Inner-Glow Micro-Interactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
        {visibleExperiences.map((exp, idx) => {
          const isWide = activeFilter !== 'all' ? true : exp.span === 'wide';
          const isSelectedForBooking = selectedZone === exp.category;
          const highlights = lang === 'zh' ? exp.highlightsZh : exp.highlightsEn;
          const pointer = glowCoords[exp.id];

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6, scale: 1.012 }}
              whileTap={{ scale: 0.994 }}
              onMouseMove={(e) => handleCardPointerMove(exp.id, e)}
              className={`${
                isWide ? 'lg:col-span-7' : 'lg:col-span-5'
              } group relative min-h-[480px] sm:min-h-[520px] rounded-3xl bento-tactile-card overflow-hidden flex flex-col justify-end ${
                isSelectedForBooking
                  ? '!border-[#E5AC53] shadow-[0_28px_70px_rgba(229,172,83,0.2)]'
                  : ''
              }`}
            >
              {/* Background Venue Photography with Tactile Zoom */}
              <div className="absolute inset-0 overflow-hidden">
                <ResilientImage
                  src={exp.image}
                  alt={lang === 'zh' ? exp.titleZh : exp.titleEn}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {/* Deep Warm Umber Multi-Stop Scrim for High Readability */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0A08] via-[#120E0B]/82 to-[#0D0A08]/25 transition-opacity duration-500 group-hover:opacity-95"
                  aria-hidden="true"
                />
              </div>

              {/* Dynamic Pointer-Tracked Inner-Glow Spotlight on Hover */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[5]"
                style={{
                  background: pointer
                    ? `radial-gradient(520px circle at ${pointer.x}px ${pointer.y}px, rgba(229, 172, 83, 0.2), rgba(201, 100, 68, 0.07) 45%, transparent 75%)`
                    : 'radial-gradient(circle at 50% 80%, rgba(229, 172, 83, 0.18), transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* Subtle Top & Perimeter Inner-Glow Rim Highlight on Hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[6]"
                style={{
                  boxShadow:
                    'inset 0 0 42px rgba(229, 172, 83, 0.16), inset 0 1px 0 0 rgba(255, 244, 224, 0.32)',
                }}
                aria-hidden="true"
              />

              {/* Top Editorial Index & Unboxed Metadata */}
              <div className="relative z-10 p-7 sm:p-9 mb-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#E5AC53] transition-transform duration-300 group-hover:translate-x-1">
                  <span>{exp.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'zh' ? exp.kickerZh : exp.kickerEn}</span>
                </div>

                {isSelectedForBooking && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5AC53] whitespace-nowrap shrink-0">
                    <Check className="w-3.5 h-3.5" />
                    {lang === 'zh' ? '已选该区域' : 'Selected Zone'}
                  </span>
                )}
              </div>

              {/* Bottom Story & Action */}
              <div className="relative z-10 p-7 sm:p-9 pt-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6F0] group-hover:text-[#FFFBF5] tracking-tight leading-[1.28] [text-wrap:balance] transition-colors">
                  {lang === 'zh' ? exp.titleZh : exp.titleEn}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#DECFC0] mt-3 leading-[1.78] max-w-2xl">
                  {lang === 'zh' ? exp.bodyZh : exp.bodyEn}
                </p>

                {/* Unboxed inline metadata highlights with middle-dot separators */}
                {highlights && highlights.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#E8D9C5]/12 group-hover:border-[#E5AC53]/30 transition-colors flex flex-wrap items-center gap-y-1.5 text-xs text-[#DECFC0]">
                    {highlights.map((item, itemIdx) => (
                      <React.Fragment key={itemIdx}>
                        {itemIdx > 0 && (
                          <span className="mx-2.5 text-[#E5AC53]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span className="text-[#FAF6F0]/95 group-hover:text-[#F3D791] transition-colors font-medium">
                          {item}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => selectBookingPreset(exp.category)}
                    className="group/btn inline-flex items-center gap-2.5 px-5 py-3 btn-amber-gradient rounded-xl text-xs font-semibold tracking-wide cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'zh' ? exp.ctaZh : exp.ctaEn}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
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
