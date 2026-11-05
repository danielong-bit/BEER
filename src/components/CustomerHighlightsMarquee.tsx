import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  useSiteData,
  TestimonialHighlight,
  ExperienceCategory,
} from '../context/SiteDataContext';
import {
  Star,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  MessageSquareQuote,
} from 'lucide-react';

export const CustomerHighlightsMarquee: React.FC = () => {
  const { data, lang, selectBookingPreset, showToast } = useSiteData();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchedTestimonials, setFetchedTestimonials] = useState<
    TestimonialHighlight[]
  >([]);
  const [lastUpdated, setLastUpdated] = useState<string>('刚刚 / Just now');

  const fetchLatestTestimonials = useCallback(
    async (showFeedback = false) => {
      setIsFetching(true);
      try {
        const res = await fetch('/data/testimonials.json', {
          headers: {
            'Cache-Control': 'no-cache',
          },
        });
        if (res.ok) {
          const json: TestimonialHighlight[] = await res.json();
          if (Array.isArray(json) && json.length > 0) {
            setFetchedTestimonials(json);
            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
              now.getMinutes()
            ).padStart(2, '0')}`;
            setLastUpdated(`${timeStr} MYT`);
            if (showFeedback) {
              showToast(
                lang === 'zh'
                  ? '已成功同步最新顾客现场好评'
                  : 'Successfully synced latest customer highlights'
              );
            }
          }
        }
      } catch {
        // Fallback gracefully to context default testimonials
      } finally {
        setIsFetching(false);
      }
    },
    [lang, showToast]
  );

  useEffect(() => {
    fetchLatestTestimonials(false);
  }, [fetchLatestTestimonials]);

  const allReviews: TestimonialHighlight[] = useMemo(() => {
    const source =
      data.testimonials && data.testimonials.length > 0
        ? data.testimonials
        : fetchedTestimonials;

    if (activeCategory === 'all') {
      return source;
    }
    return source.filter((item) => item.category === activeCategory);
  }, [data.testimonials, fetchedTestimonials, activeCategory]);

  const row1 = useMemo(() => {
    if (allReviews.length <= 4) return allReviews;
    return allReviews.filter((_, i) => i % 2 === 0);
  }, [allReviews]);

  const row2 = useMemo(() => {
    if (allReviews.length <= 4) return allReviews;
    return allReviews.filter((_, i) => i % 2 !== 0);
  }, [allReviews]);

  const categoryFilters = [
    {
      id: 'all',
      labelZh: '全部好评',
      labelEn: 'All',
    },
    {
      id: 'vip-pr',
      labelZh: '美女 PR',
      labelEn: 'VIP PR',
    },
    {
      id: 'beer',
      labelZh: '冰镇生啤',
      labelEn: 'Cold Beer',
    },
    {
      id: 'karaoke',
      labelZh: '开放麦唱 K',
      labelEn: 'Karaoke',
    },
    {
      id: 'snooker',
      labelZh: '霓虹桌球',
      labelEn: 'Snooker',
    },
    {
      id: 'party',
      labelZh: '自助包场',
      labelEn: 'Buffet',
    },
  ];

  const handleBookPreset = (cat: string) => {
    if (
      cat === 'vip-pr' ||
      cat === 'karaoke' ||
      cat === 'snooker' ||
      cat === 'buffet'
    ) {
      selectBookingPreset(cat as ExperienceCategory);
    } else if (cat === 'party') {
      selectBookingPreset('buffet');
    } else {
      selectBookingPreset('vip-pr');
    }
  };

  const renderReviewCard = (item: TestimonialHighlight, indexKey: string) => {
    const quote = lang === 'zh' ? item.quoteZh : item.quoteEn;
    const role = lang === 'zh' ? item.roleZh : item.roleEn;
    const date = lang === 'zh' ? item.dateZh : item.dateEn;
    const tag = lang === 'zh' ? item.highlightTagZh : item.highlightTagEn;

    const initials = item.author
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <article
        key={`${item.id}-${indexKey}`}
        className="w-[295px] sm:w-[390px] shrink-0 p-5 sm:p-7 rounded-2xl sm:rounded-3xl earth-card-interactive flex flex-col justify-between group/card relative overflow-hidden"
      >
        {/* Subtle Ambient Radial Highlight on Card Corner */}
        <div
          className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-35 group-hover/card:opacity-80 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(229, 172, 83, 0.22) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div>
          {/* Top Kicker Row: Unboxed Highlight Label + 5 Stars */}
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#E8D9C5]/10">
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#E5AC53] truncate">
              {tag}
            </span>

            <div
              className="flex items-center gap-0.5 text-[#E5AC53] shrink-0"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#E5AC53] text-[#E5AC53]"
                />
              ))}
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="relative">
            <MessageSquareQuote className="w-4 h-4 text-[#E5AC53]/25 mb-1.5 pointer-events-none" />
            <p className="text-xs sm:text-sm text-[#FAF6F0] leading-[1.78] font-normal">
              “{quote}”
            </p>
          </div>
        </div>

        {/* Footer: Reviewer Info + Direct Zone Booking Trigger */}
        <div className="mt-5 pt-4 border-t border-[#E8D9C5]/10 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2B2017] to-[#140F0C] border border-[#E5AC53]/35 flex items-center justify-center text-xs font-semibold text-[#E5AC53] shrink-0 font-mono">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-[#FAF6F0] truncate">
                  {item.author}
                </span>
                {item.verified && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#6CD17D] shrink-0"
                    aria-label="Verified Guest"
                  />
                )}
              </div>
              <div className="text-[11px] text-[#A69686] flex items-center gap-1 truncate mt-0.5">
                <span className="truncate">{role}</span>
                <span className="text-[#E8D9C5]/30" aria-hidden="true">
                  ·
                </span>
                <span className="shrink-0">{date}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleBookPreset(item.category)}
            className="group/cta px-3 py-1.5 rounded-xl bg-[#140F0C] hover:bg-[#E5AC53] border border-[#E8D9C5]/15 hover:border-[#E5AC53] text-[11px] text-[#DECFC0] hover:text-[#0D0A08] font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 shrink-0 whitespace-nowrap"
          >
            <span>{lang === 'zh' ? '预订同款' : 'Book'}</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover/cta:translate-x-0.5" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      id="reviews"
      className="relative bg-gradient-to-b from-[#110D0A] via-[#16110D] to-[#0D0A08] text-[#FAF6F0] py-12 sm:py-16 lg:py-24 border-t border-b border-[#E8D9C5]/10 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 15%, rgba(229, 172, 83, 0.08), transparent 55%), radial-gradient(circle at 85% 75%, rgba(201, 100, 68, 0.05), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 pb-6 sm:pb-8 border-b border-[#E8D9C5]/10">
          <div className="max-w-2xl">
            <div className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-2 sm:mb-3">
              {lang === 'zh'
                ? '03 · 顾客真实口碑纪实 · REAL PATRON HIGHLIGHTS'
                : '03 · LATEST REVIEWS & NIGHTLIFE HIGHLIGHTS'}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold tracking-tight leading-[1.24] text-[#FAF6F0] [text-wrap:balance]">
              {lang === 'zh'
                ? '每一个尽兴的深夜，都是甲洞熟客的真实好评'
                : 'Real nights, honest praise from Metro Prima guests'}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-between gap-3 max-w-md">
            <p className="text-xs sm:text-[15px] leading-[1.75] text-[#DECFC0]">
              {lang === 'zh'
                ? '收集自店内熟客与订台真实反馈。轻触或悬停在卡片上即可暂停细看。'
                : 'Verified testimonials from real Metro Prima patrons. Tap or hover to pause.'}
            </p>

            {/* Fetch & Status Controls */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#A69686] font-mono tabular-nums">
                {lang === 'zh' ? '最新同步' : 'Synced'}: {lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => fetchLatestTestimonials(true)}
                disabled={isFetching}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8D9C5]/15 hover:border-[#E5AC53] bg-[#140F0C] text-xs text-[#DECFC0] hover:text-[#FAF6F0] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`w-3 h-3 text-[#E5AC53] ${
                    isFetching ? 'animate-spin' : ''
                  }`}
                />
                <span>
                  {isFetching
                    ? lang === 'zh'
                      ? '同步中...'
                      : 'Syncing...'
                    : lang === 'zh'
                    ? '刷新好评'
                    : 'Refresh'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* IMAGE 3 FIX: Vertically Stacked, Crisp 2x2 Mobile / 4-Col Desktop Metric Grid (Zero squished text) */}
        <div className="mt-6 mb-6 earth-card rounded-2xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-r border-[#E8D9C5]/10 lg:border-b-0 flex flex-col justify-between">
            <span className="text-[11px] sm:text-xs font-semibold text-[#E5AC53] whitespace-nowrap">
              {lang === 'zh' ? '综合口碑评分' : 'Overall Rating'}
            </span>
            <strong className="text-xl sm:text-2xl font-display font-semibold text-[#FAF6F0] font-mono tabular-nums whitespace-nowrap mt-1.5">
              4.9 / 5.0
            </strong>
            <span className="text-[11px] sm:text-xs text-[#DECFC0] mt-1 whitespace-nowrap">
              {lang === 'zh' ? '500+ 桌真实好评' : '500+ Verified Tables'}
            </span>
          </div>

          <div className="p-4 sm:p-6 border-b border-[#E8D9C5]/10 lg:border-b-0 lg:border-r flex flex-col justify-between">
            <span className="text-[11px] sm:text-xs font-semibold text-[#E5AC53] whitespace-nowrap">
              {lang === 'zh' ? '美女 PR 好评率' : 'VIP PR Vibe'}
            </span>
            <strong className="text-xl sm:text-2xl font-display font-semibold text-[#FAF6F0] font-mono tabular-nums whitespace-nowrap mt-1.5">
              99.2%
            </strong>
            <span className="text-[11px] sm:text-xs text-[#DECFC0] mt-1 whitespace-nowrap">
              {lang === 'zh' ? '祝酒摇骰热场互动' : 'Toasts & Dice Games'}
            </span>
          </div>

          <div className="p-4 sm:p-6 border-r border-[#E8D9C5]/10 flex flex-col justify-between">
            <span className="text-[11px] sm:text-xs font-semibold text-[#E5AC53] whitespace-nowrap">
              {lang === 'zh' ? '人气必点套餐' : 'Popular Combo'}
            </span>
            <strong className="text-xl sm:text-2xl font-display font-semibold text-[#FAF6F0] font-mono tabular-nums whitespace-nowrap mt-1.5">
              RM210
            </strong>
            <span className="text-[11px] sm:text-xs text-[#DECFC0] mt-1 whitespace-nowrap">
              {lang === 'zh' ? '双桶冰啤超值组合' : '2-Bucket Beer Combo'}
            </span>
          </div>

          <div className="p-4 sm:p-6 flex flex-col justify-between">
            <span className="text-[11px] sm:text-xs font-semibold text-[#E5AC53] whitespace-nowrap">
              {lang === 'zh' ? '深夜营业保障' : 'Late-Night Hours'}
            </span>
            <strong className="text-xl sm:text-2xl font-display font-semibold text-[#FAF6F0] font-mono tabular-nums whitespace-nowrap mt-1.5">
              02:00 AM
            </strong>
            <span className="text-[11px] sm:text-xs text-[#DECFC0] mt-1 whitespace-nowrap">
              {lang === 'zh' ? '天天营业不打烊' : 'Open 7 Nights Daily'}
            </span>
          </div>
        </div>

        {/* Horizontally Scrollable Category Filter Bar on Phone */}
        <div className="flex items-center justify-between gap-4 pb-5 sm:pb-6">
          <div
            className="flex items-center gap-1.5 p-1.5 earth-pill-surface rounded-2xl overflow-x-auto max-w-full no-scrollbar"
            role="tablist"
            aria-label="Filter customer testimonials"
          >
            {categoryFilters.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'btn-amber-gradient font-semibold'
                      : 'text-[#DECFC0] hover:text-[#FAF6F0]'
                  }`}
                >
                  {lang === 'zh' ? cat.labelZh : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CONTINUOUS SMOOTH MARQUEE TICKER TRACKS */}
      <div className="relative w-full space-y-4 sm:space-y-5 pt-1">
        {/* Horizontal Gradient Fade Masks */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-28 z-20 bg-gradient-to-r from-[#0D0A08] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-28 z-20 bg-gradient-to-l from-[#0D0A08] to-transparent"
          aria-hidden="true"
        />

        {/* Track 1: Marquee moving Left */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-left flex gap-4 sm:gap-6 hover:[animation-play-state:paused]">
            {row1.map((item, idx) => renderReviewCard(item, `t1-a-${idx}`))}
            {row1.map((item, idx) => renderReviewCard(item, `t1-b-${idx}`))}
            {row1.map((item, idx) => renderReviewCard(item, `t1-c-${idx}`))}
          </div>
        </div>

        {/* Track 2: Marquee moving Right */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-right flex gap-4 sm:gap-6 hover:[animation-play-state:paused]">
            {row2.map((item, idx) => renderReviewCard(item, `t2-a-${idx}`))}
            {row2.map((item, idx) => renderReviewCard(item, `t2-b-${idx}`))}
            {row2.map((item, idx) => renderReviewCard(item, `t2-c-${idx}`))}
          </div>
        </div>
      </div>
    </section>
  );
};
