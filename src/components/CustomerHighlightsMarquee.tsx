import React, { useState, useEffect, useMemo } from 'react';
import {
  useSiteData,
  TestimonialHighlight,
  ExperienceCategory,
} from '../context/SiteDataContext';
import { Star, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const CustomerHighlightsMarquee: React.FC = () => {
  const { data, lang, selectBookingPreset } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [fetchedTestimonials, setFetchedTestimonials] = useState<TestimonialHighlight[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/data/testimonials.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && Array.isArray(json) && json.length > 0) {
          setFetchedTestimonials(json);
        }
      })
      .catch(() => {
        // Fallback to context testimonials
      });
    return () => {
      active = false;
    };
  }, []);

  const allReviews = useMemo(() => {
    const source =
      data.testimonials && data.testimonials.length > 0
        ? data.testimonials
        : fetchedTestimonials;
    if (activeCategory === 'all') return source;
    return source.filter((item) => item.category === activeCategory);
  }, [data.testimonials, fetchedTestimonials, activeCategory]);

  const row1 = useMemo(
    () => (allReviews.length <= 4 ? allReviews : allReviews.filter((_, i) => i % 2 === 0)),
    [allReviews]
  );

  const row2 = useMemo(
    () => (allReviews.length <= 4 ? allReviews : allReviews.filter((_, i) => i % 2 !== 0)),
    [allReviews]
  );

  const filters = [
    { id: 'all', zh: '全部', en: 'All' },
    { id: 'vip-pr', zh: '美女 PR', en: 'VIP PR' },
    { id: 'beer', zh: '冰啤', en: 'Beer' },
    { id: 'karaoke', zh: '唱 K', en: 'Karaoke' },
    { id: 'snooker', zh: '桌球', en: 'Snooker' },
    { id: 'party', zh: '包场', en: 'Party' },
  ];

  const handleBookFromReview = (cat: string) => {
    if (cat === 'vip-pr' || cat === 'karaoke' || cat === 'snooker' || cat === 'buffet') {
      selectBookingPreset(cat as ExperienceCategory);
    } else if (cat === 'party') {
      selectBookingPreset('buffet');
    } else {
      selectBookingPreset('vip-pr');
    }
  };

  const renderCard = (item: TestimonialHighlight, keySuffix: string) => {
    const quote = lang === 'zh' ? item.quoteZh : item.quoteEn;
    const tag = lang === 'zh' ? item.highlightTagZh : item.highlightTagEn;
    const initials = item.author
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <article
        key={`${item.id}-${keySuffix}`}
        className="w-[290px] sm:w-[370px] shrink-0 p-5 rounded-[24px] bento-card flex flex-col justify-between group"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F0B857]/12 text-[#F0B857] text-[11px] font-semibold">
              {tag}
            </span>
            <div className="flex items-center gap-0.5 text-[#F0B857]">
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#F0B857]" />
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#FAF6F0]/90 leading-relaxed">“{quote}”</p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#FAF0E0]/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#1F1812] border border-[#F0B857]/30 flex items-center justify-center text-[11px] font-mono font-semibold text-[#F0B857] shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-[#FAF6F0] truncate">
                  {item.author}
                </span>
                {item.verified && (
                  <CheckCircle2 className="w-3 h-3 text-[#6CD17D] shrink-0" />
                )}
              </div>
              <div className="text-[11px] text-[#8A7B6C] truncate">
                {lang === 'zh' ? item.dateZh : item.dateEn}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleBookFromReview(item.category)}
            className="p-2 rounded-full bg-[#FAF6F0]/[0.05] hover:bg-[#F0B857] text-[#CBBBA8] hover:text-[#070605] transition-colors cursor-pointer shrink-0"
            aria-label={lang === 'zh' ? '预订同款' : 'Book this vibe'}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="reviews" className="relative py-14 sm:py-20 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
            {lang === 'zh' ? '熟客口碑' : 'Guest Reviews'}
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-xs font-mono">
            <Star className="w-3.5 h-3.5 fill-[#F0B857] text-[#F0B857]" />
            <span className="font-semibold text-[#FAF6F0]">4.9</span>
            <span className="text-[#8A7B6C]">· 500+</span>
          </div>
        </div>

        <div
          className="flex items-center gap-1 p-1 glass-pill rounded-2xl overflow-x-auto max-w-full no-scrollbar"
          role="tablist"
        >
          {filters.map((f) => {
            const active = activeCategory === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'btn-gold font-semibold' : 'text-[#CBBBA8] hover:text-[#FAF6F0]'
                }`}
              >
                {lang === 'zh' ? f.zh : f.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual Smooth Marquee Tracks */}
      <div className="relative w-full space-y-4">
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-28 z-20 bg-gradient-to-r from-[#070605] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-28 z-20 bg-gradient-to-l from-[#070605] to-transparent"
          aria-hidden="true"
        />

        <div className="overflow-hidden py-1">
          <div className="animate-marquee-left flex">
            <div className="flex gap-4 pr-4 shrink-0">
              {row1.map((item, idx) => renderCard(item, `r1a-${idx}`))}
              {row1.length < 4 && row1.map((item, idx) => renderCard(item, `r1a2-${idx}`))}
            </div>
            <div className="flex gap-4 pr-4 shrink-0" aria-hidden="true">
              {row1.map((item, idx) => renderCard(item, `r1b-${idx}`))}
              {row1.length < 4 && row1.map((item, idx) => renderCard(item, `r1b2-${idx}`))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden py-1">
          <div className="animate-marquee-right flex">
            <div className="flex gap-4 pr-4 shrink-0">
              {row2.map((item, idx) => renderCard(item, `r2a-${idx}`))}
              {row2.length < 4 && row2.map((item, idx) => renderCard(item, `r2a2-${idx}`))}
            </div>
            <div className="flex gap-4 pr-4 shrink-0" aria-hidden="true">
              {row2.map((item, idx) => renderCard(item, `r2b-${idx}`))}
              {row2.length < 4 && row2.map((item, idx) => renderCard(item, `r2b2-${idx}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
