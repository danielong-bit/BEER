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
  Sparkles,
  ArrowRight,
  MessageSquareQuote,
  Flame,
  Users,
  Beer,
  Mic,
  Trophy,
} from 'lucide-react';

export const CustomerHighlightsMarquee: React.FC = () => {
  const { data, lang, selectBookingPreset, showToast } = useSiteData();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchedTestimonials, setFetchedTestimonials] = useState<
    TestimonialHighlight[]
  >([]);
  const [lastUpdated, setLastUpdated] = useState<string>('刚刚 / Just now');

  // Real fetch function targeting /data/testimonials.json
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
                  ? '已成功拉取最新顾客现场好评'
                  : 'Successfully fetched latest customer highlights'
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

  // Merge CMS testimonials with fetched testimonials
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

  // Split into two sets for dual-directional or staggered infinite marquee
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
      labelZh: '全部真实好评',
      labelEn: 'All Highlights',
      icon: Sparkles,
    },
    {
      id: 'vip-pr',
      labelZh: '美女 PR 助兴',
      labelEn: 'VIP PR Hostesses',
      icon: Flame,
    },
    {
      id: 'beer',
      labelZh: '冰爽啤酒畅饮',
      labelEn: 'Ice-Cold Beer',
      icon: Beer,
    },
    {
      id: 'karaoke',
      labelZh: '开放麦巨幕唱 K',
      labelEn: 'Open Mic Stage',
      icon: Mic,
    },
    {
      id: 'snooker',
      labelZh: '霓虹桌球俱乐部',
      labelEn: 'Neon Snooker',
      icon: Trophy,
    },
    {
      id: 'party',
      labelZh: '自助盛宴与包场',
      labelEn: 'Group Buffets',
      icon: Users,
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
    } else {
      selectBookingPreset('vip-pr');
    }
  };

  const renderReviewCard = (item: TestimonialHighlight, indexKey: string) => {
    const quote = lang === 'zh' ? item.quoteZh : item.quoteEn;
    const role = lang === 'zh' ? item.roleZh : item.roleEn;
    const date = lang === 'zh' ? item.dateZh : item.dateEn;
    const tag = lang === 'zh' ? item.highlightTagZh : item.highlightTagEn;

    // Get initials for styled fallback avatar
    const initials = item.author
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div
        key={`${item.id}-${indexKey}`}
        className="w-[340px] sm:w-[410px] shrink-0 p-6 sm:p-7 rounded-3xl earth-card-interactive flex flex-col justify-between group/card relative overflow-hidden transition-all duration-300"
      >
        {/* Subtle Ambient Radial Highlight on Card Corner */}
        <div
          className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-40 group-hover/card:opacity-80 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(229, 172, 83, 0.25) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div>
          {/* Header row: Category Pill + 5 Stars + Verified Tag */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#261E17] text-[#E5AC53] border border-[#E5AC53]/25 tracking-wide">
              {tag}
            </span>

            {/* 5 Filled Amber Stars */}
            <div
              className="flex items-center gap-1 text-[#E5AC53]"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-[#E5AC53] text-[#E5AC53]"
                />
              ))}
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="relative">
            <MessageSquareQuote className="w-6 h-6 text-[#E5AC53]/20 absolute -top-2 -left-1 pointer-events-none" />
            <p className="text-sm sm:text-[15px] text-[#FAF6F0] leading-[1.8] pl-2 font-normal">
              "{quote}"
            </p>
          </div>
        </div>

        {/* Footer: Reviewer Info + Quick Booking Link */}
        <div className="mt-6 pt-5 border-t border-[#E8D9C5]/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2D221A] to-[#140F0C] border border-[#E5AC53]/40 flex items-center justify-center text-xs font-semibold text-[#E5AC53] shrink-0 font-mono shadow-sm">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-semibold text-[#FAF6F0]">
                  {item.author}
                </span>
                {item.verified && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#6CD17D] shrink-0"
                    aria-label="Verified Customer"
                  />
                )}
              </div>
              <div className="text-[11px] text-[#A69686] flex items-center gap-1.5">
                <span>{role}</span>
                <span className="text-[#E8D9C5]/30">·</span>
                <span>{date}</span>
              </div>
            </div>
          </div>

          {/* Direct Experience Booking Trigger */}
          <button
            type="button"
            onClick={() => handleBookPreset(item.category)}
            className="group/cta px-3 py-2 rounded-xl bg-[#140F0C] hover:bg-[#E5AC53] border border-[#E8D9C5]/15 hover:border-[#E5AC53] text-[11px] text-[#DECFC0] hover:text-[#0D0A08] font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 shrink-0"
            title={
              lang === 'zh'
                ? '预订此类型体验桌位'
                : 'Book this experience zone'
            }
          >
            <span>{lang === 'zh' ? '预订同款' : 'Book Zone'}</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover/cta:translate-x-0.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="reviews"
      className="relative bg-gradient-to-b from-[#110D0A] via-[#16110D] to-[#0D0A08] text-[#FAF6F0] py-24 lg:py-32 border-t border-b border-[#E8D9C5]/10 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 15%, rgba(229, 172, 83, 0.09), transparent 55%), radial-gradient(circle at 85% 75%, rgba(201, 100, 68, 0.06), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E8D9C5]/10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
              <span>
                {lang === 'zh'
                  ? '03 · 顾客现场口碑纪实 · REAL CUSTOMER HIGHLIGHTS'
                  : '03 · LATEST REVIEWS & NIGHTLIFE HIGHLIGHTS'}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#6CD17D] animate-pulse" />
              <span className="text-[10px] tracking-normal text-[#6CD17D] font-mono font-medium">
                LIVE
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.22] text-[#FAF6F0] [text-wrap:balance]">
              {lang === 'zh'
                ? '每一个尽兴的深夜，都是甲洞朋友的真实好评'
                : 'Real nights, honest reviews from Metro Prima guests'}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-between gap-4 max-w-md">
            <p className="text-[15px] leading-[1.8] text-[#DECFC0]">
              {lang === 'zh'
                ? '冰镇生啤、美女 PR 热场互动、巨幕开放麦与霓虹桌球——收集自真实顾客与订台微信/WhatsApp 反馈。将鼠标移至卡片即可暂停滚动细看。'
                : 'Ice-cold beers, lively PR hostesses, stage acoustics and snooker frames. Verified testimonials from real patrons. Hover over any review card to pause.'}
            </p>

            {/* Fetch & Status Controls */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#A69686] font-mono">
                {lang === 'zh' ? '更新于' : 'Updated'}: {lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => fetchLatestTestimonials(true)}
                disabled={isFetching}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8D9C5]/15 hover:border-[#E5AC53] bg-[#140F0C] text-xs text-[#DECFC0] hover:text-[#FAF6F0] transition-colors cursor-pointer disabled:opacity-50"
                title={
                  lang === 'zh' ? '拉取最新口碑数据' : 'Fetch latest reviews'
                }
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#E5AC53] ${
                    isFetching ? 'animate-spin' : ''
                  }`}
                />
                <span>
                  {isFetching
                    ? lang === 'zh'
                      ? '获取中...'
                      : 'Fetching...'
                    : lang === 'zh'
                    ? '拉取最新好评'
                    : 'Fetch Latest'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Aggregate Nightlife Metrics Strip */}
        <div className="mt-8 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl earth-card border border-[#E8D9C5]/10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#A69686]">
              <span>{lang === 'zh' ? '整体综合评分' : 'Overall Rating'}</span>
              <div className="flex text-[#E5AC53]">
                <Star className="w-3.5 h-3.5 fill-[#E5AC53]" />
              </div>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-semibold text-[#FAF6F0]">
                4.9
              </span>
              <span className="text-xs text-[#A69686] font-mono">/ 5.0</span>
            </div>
            <span className="text-[11px] text-[#DECFC0] mt-1">
              {lang === 'zh' ? '超过 500+ 桌位真实好评' : '500+ Verified Guests'}
            </span>
          </div>

          <div className="p-4 rounded-2xl earth-card border border-[#E8D9C5]/10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#A69686]">
              <span>{lang === 'zh' ? '美女 PR 满意度' : 'PR Hostess Vibe'}</span>
              <Flame className="w-3.5 h-3.5 text-[#E5AC53]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-semibold text-[#E5AC53]">
                99.2%
              </span>
            </div>
            <span className="text-[11px] text-[#DECFC0] mt-1">
              {lang === 'zh' ? '祝酒摇骰合唱赞赏' : 'High Energy Duets & Toasting'}
            </span>
          </div>

          <div className="p-4 rounded-2xl earth-card border border-[#E8D9C5]/10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#A69686]">
              <span>{lang === 'zh' ? '冰啤回购率' : 'Beer Bucket Value'}</span>
              <Beer className="w-3.5 h-3.5 text-[#E5AC53]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-semibold text-[#FAF6F0] font-mono">
                RM108起
              </span>
            </div>
            <span className="text-[11px] text-[#DECFC0] mt-1">
              {lang === 'zh' ? '双桶组合最受欢迎' : '2-Bucket Combos Favored'}
            </span>
          </div>

          <div className="p-4 rounded-2xl earth-card border border-[#E8D9C5]/10 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#A69686]">
              <span>{lang === 'zh' ? '深夜营业承诺' : 'Late-Night Hours'}</span>
              <span className="w-2 h-2 rounded-full bg-[#6CD17D]" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-semibold text-[#FAF6F0] font-mono">
                02:00 AM
              </span>
            </div>
            <span className="text-[11px] text-[#DECFC0] mt-1">
              {lang === 'zh' ? '每日营业 · 聚到尽兴' : 'Open 7 Nights a Week'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-8">
          {categoryFilters.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'btn-amber-gradient font-semibold'
                    : 'bg-[#18130F] text-[#DECFC0] hover:text-[#FAF6F0] border border-[#E8D9C5]/12 hover:border-[#E5AC53]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{lang === 'zh' ? cat.labelZh : cat.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTINUOUS SMOOTH MARQUEE TICKER TRACKS */}
      <div className="relative w-full space-y-6 pt-2">
        {/* Subtle Horizontal Gradient Fade Masks for Cinema Look */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-20 bg-gradient-to-r from-[#0D0A08] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-20 bg-gradient-to-l from-[#0D0A08] to-transparent"
          aria-hidden="true"
        />

        {/* Track 1: Marquee moving Left */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-left flex gap-6 hover:[animation-play-state:paused]">
            {row1.map((item, idx) => renderReviewCard(item, `t1-a-${idx}`))}
            {row1.map((item, idx) => renderReviewCard(item, `t1-b-${idx}`))}
            {row1.map((item, idx) => renderReviewCard(item, `t1-c-${idx}`))}
          </div>
        </div>

        {/* Track 2: Marquee moving Right (Reverse direction for dynamic rhythm) */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-right flex gap-6 hover:[animation-play-state:paused]">
            {row2.map((item, idx) => renderReviewCard(item, `t2-a-${idx}`))}
            {row2.map((item, idx) => renderReviewCard(item, `t2-b-${idx}`))}
            {row2.map((item, idx) => renderReviewCard(item, `t2-c-${idx}`))}
          </div>
        </div>
      </div>

      {/* Bottom Conversion Prompt */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 mt-12 text-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-3 py-3 px-6 rounded-2xl bg-[#140F0C] border border-[#E8D9C5]/12 text-xs sm:text-sm text-[#DECFC0]">
          <span>
            {lang === 'zh'
              ? '今晚就来 Wonderful 9 体验同款火热气氛？'
              : 'Ready to experience the lively Wonderful 9 nightlife tonight?'}
          </span>
          <a
            href="#reserve"
            className="font-semibold text-[#E5AC53] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'zh' ? '立即预订桌位' : 'Book Your Table'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
