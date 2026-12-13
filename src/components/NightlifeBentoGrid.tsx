import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useSiteData, ExperienceCategory } from '../context/SiteDataContext';
import { ResilientImage } from './ResilientImage';
import { Check, ArrowUpRight, Sparkles, Mic2, CircleDot, Utensils } from 'lucide-react';

const CATEGORY_ICONS: Record<ExperienceCategory, React.ReactNode> = {
  'vip-pr': <Sparkles className="w-3.5 h-3.5" />,
  karaoke: <Mic2 className="w-3.5 h-3.5" />,
  snooker: <CircleDot className="w-3.5 h-3.5" />,
  buffet: <Utensils className="w-3.5 h-3.5" />,
};

export const NightlifeBentoGrid: React.FC = () => {
  const { data, lang, selectedZone, selectBookingPreset } = useSiteData();
  const [activeFilter, setActiveFilter] = useState<'all' | ExperienceCategory>('all');
  const [glowCoords, setGlowCoords] = useState<Record<string, { x: number; y: number }>>({});

  const filterTabs: { id: 'all' | ExperienceCategory; labelZh: string; labelEn: string }[] = [
    { id: 'all', labelZh: '全部', labelEn: 'All' },
    { id: 'vip-pr', labelZh: '美女 PR', labelEn: 'VIP PR' },
    { id: 'karaoke', labelZh: '开放麦', labelEn: 'Karaoke' },
    { id: 'snooker', labelZh: '霓虹桌球', labelEn: 'Snooker' },
    { id: 'buffet', labelZh: '包场自助', labelEn: 'Buffet' },
  ];

  const visibleExperiences =
    activeFilter === 'all'
      ? data.experiences
      : data.experiences.filter((e) => e.category === activeFilter);

  const handleCardPointerMove = (id: string, e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowCoords((prev) => ({
      ...prev,
      [id]: { x: e.clientX - rect.left, y: e.clientY - rect.top },
    }));
  };

  return (
    <section
      id="experience"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      {/* Compact Interactive Header Bar (Zero Explanatory Fluff) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 sm:mb-9">
        <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
          {lang === 'zh' ? '今晚怎么玩' : 'Choose Your Vibe'}
        </h2>

        <div
          className="flex items-center gap-1 p-1 glass-pill rounded-2xl overflow-x-auto max-w-full no-scrollbar"
          role="tablist"
          aria-label="Filter nightlife zones"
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
                    ? 'btn-gold font-semibold'
                    : 'text-[#CBBBA8] hover:text-[#FAF6F0]'
                }`}
              >
                {lang === 'zh' ? tab.labelZh : tab.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Bleed Visual Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {visibleExperiences.map((exp, idx) => {
          const isWide = activeFilter !== 'all' ? true : exp.span === 'wide';
          const isSelected = selectedZone === exp.category;
          const highlights = lang === 'zh' ? exp.highlightsZh : exp.highlightsEn;
          const pointer = glowCoords[exp.id];

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={(e) => handleCardPointerMove(exp.id, e)}
              onClick={() => selectBookingPreset(exp.category)}
              className={`${
                isWide ? 'lg:col-span-7' : 'lg:col-span-5'
              } group relative rounded-[26px] sm:rounded-[30px] overflow-hidden cursor-pointer min-h-[300px] sm:min-h-[370px] flex flex-col justify-between border transition-all duration-500 ${
                isSelected
                  ? 'border-[#F0B857] shadow-[0_24px_60px_-12px_rgba(240,184,87,0.3)]'
                  : 'border-[#FAF0E0]/10 hover:border-[#F0B857]/50'
              }`}
            >
              {/* Full-Bleed Background Photo */}
              <div className="absolute inset-0 bg-[#110D0A]">
                <ResilientImage
                  src={exp.image}
                  alt={lang === 'zh' ? exp.titleZh : exp.titleEn}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {/* Rich Bottom Editorial Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#070605]/45 to-[#070605]/15 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </div>

              {/* Dynamic Pointer Spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2]"
                style={{
                  background: pointer
                    ? `radial-gradient(420px circle at ${pointer.x}px ${pointer.y}px, rgba(240, 184, 87, 0.2), transparent 70%)`
                    : undefined,
                }}
                aria-hidden="true"
              />

              {/* Top Floating Status Bar */}
              <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-[11px] font-semibold tracking-wider text-[#F0B857]">
                  {CATEGORY_ICONS[exp.category]}
                  <span>{lang === 'zh' ? exp.kickerZh : exp.kickerEn}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                    isSelected
                      ? 'btn-gold'
                      : 'glass-pill text-[#FAF6F0]/80 group-hover:text-[#F0B857] group-hover:border-[#F0B857]/40'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '已选' : 'Selected'}</span>
                    </>
                  ) : (
                    <>
                      <span>{lang === 'zh' ? exp.ctaZh : exp.ctaEn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
              </div>

              {/* Bottom Glass Content Overlay (Ultra-Concise) */}
              <div className="relative z-10 p-5 sm:p-7 pt-10">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6F0] tracking-tight">
                  {lang === 'zh' ? exp.titleZh : exp.titleEn}
                </h3>

                {highlights && highlights.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {highlights.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF6F0]/10 backdrop-blur-md border border-[#FAF6F0]/12 text-[11px] font-medium text-[#FAF6F0]/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
