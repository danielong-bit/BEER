import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteData, DrinkPackage } from '../context/SiteDataContext';
import { Check, ArrowUpRight, SlidersHorizontal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const BeerScrollStage: React.FC = () => {
  const {
    data,
    lang,
    selectedDrink,
    selectBookingPreset,
    setIsAdminOpen,
  } = useSiteData();

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const primaryLiquidRef = useRef<HTMLDivElement | null>(null);
  const companionLiquidRef = useRef<HTMLDivElement | null>(null);
  const primaryFoamRef = useRef<HTMLDivElement | null>(null);
  const companionFoamRef = useRef<HTMLDivElement | null>(null);
  const pourStreamRef = useRef<HTMLDivElement | null>(null);
  const leftTelemetryRef = useRef<HTMLDivElement | null>(null);
  const rightTelemetryRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [fillPercent, setFillPercent] = useState(68);
  const [scrollDirection, setScrollDirection] = useState<'pouring' | 'sipping'>('pouring');
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const manualOverrideRef = useRef<number | null>(null);

  const drinks = data.drinks.length > 0 ? data.drinks : [];
  const activeDrink: DrinkPackage | undefined =
    drinks[activeIndex] || drinks[0];

  useEffect(() => {
    manualOverrideRef.current = manualOverride;
  }, [manualOverride]);

  // GSAP ScrollTrigger realistic beer pouring & level rise/fall animation
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const pourState = { level: 26 };

    const ctx = gsap.context(() => {
      gsap.to(pourState, {
        level: 95,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 82%',
          end: 'bottom 28%',
          scrub: 0.65,
          onUpdate: (self) => {
            setScrollDirection(self.direction >= 0 ? 'pouring' : 'sipping');

            if (manualOverrideRef.current !== null) return;

            const currentLevel = Math.round(
              Math.max(24, Math.min(96, pourState.level))
            );
            const companionLevel = Math.round(
              Math.max(20, Math.min(92, currentLevel * 0.88))
            );
            const foamHeight = Math.max(18, Math.round(currentLevel * 0.24));
            const companionFoamHeight = Math.max(
              14,
              Math.round(companionLevel * 0.22)
            );

            setFillPercent(currentLevel);

            if (primaryLiquidRef.current) {
              gsap.set(primaryLiquidRef.current, {
                height: `${currentLevel}%`,
              });
            }
            if (companionLiquidRef.current) {
              gsap.set(companionLiquidRef.current, {
                height: `${companionLevel}%`,
              });
            }
            if (primaryFoamRef.current) {
              gsap.set(primaryFoamRef.current, {
                height: `${foamHeight}px`,
              });
            }
            if (companionFoamRef.current) {
              gsap.set(companionFoamRef.current, {
                height: `${companionFoamHeight}px`,
              });
            }
            if (pourStreamRef.current) {
              const isPouringDown = self.direction >= 0 && currentLevel < 94;
              gsap.set(pourStreamRef.current, {
                height: `${Math.max(38, 100 - currentLevel * 0.48)}%`,
                opacity: isPouringDown ? 0.9 : 0.25,
                scaleX: isPouringDown ? 1.15 : 0.75,
              });
            }
            if (leftTelemetryRef.current) {
              gsap.set(leftTelemetryRef.current, {
                y: (1 - self.progress) * 18,
              });
            }
            if (rightTelemetryRef.current) {
              gsap.set(rightTelemetryRef.current, {
                y: -(1 - self.progress) * 20,
              });
            }

            if (drinks.length > 1) {
              const idx = Math.min(
                drinks.length - 1,
                Math.floor(self.progress * drinks.length * 0.99)
              );
              setActiveIndex(idx);
            }
          },
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, [drinks.length]);

  // Sync GSAP targets when user drags manual slider or switches brand tab
  useEffect(() => {
    if (manualOverride === null) return;
    const targetLevel = Math.round(
      Math.max(24, Math.min(96, manualOverride * 100))
    );
    const companionLevel = Math.round(
      Math.max(20, Math.min(92, targetLevel * 0.88))
    );
    setFillPercent(targetLevel);

    if (primaryLiquidRef.current) {
      gsap.to(primaryLiquidRef.current, {
        height: `${targetLevel}%`,
        duration: 0.45,
        ease: 'power2.out',
      });
    }
    if (companionLiquidRef.current) {
      gsap.to(companionLiquidRef.current, {
        height: `${companionLevel}%`,
        duration: 0.55,
        ease: 'power2.out',
      });
    }
    if (primaryFoamRef.current) {
      gsap.to(primaryFoamRef.current, {
        height: `${Math.max(18, Math.round(targetLevel * 0.24))}px`,
        duration: 0.45,
        ease: 'power2.out',
      });
    }
    if (companionFoamRef.current) {
      gsap.to(companionFoamRef.current, {
        height: `${Math.max(14, Math.round(companionLevel * 0.22))}px`,
        duration: 0.55,
        ease: 'power2.out',
      });
    }
    if (pourStreamRef.current) {
      gsap.to(pourStreamRef.current, {
        height: `${Math.max(38, 100 - targetLevel * 0.48)}%`,
        opacity: targetLevel < 94 ? 0.85 : 0.2,
        duration: 0.35,
      });
    }
  }, [manualOverride]);

  // Effervescent Carbonation Canvas inside Pint Glass
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = 320);
    const height = (canvas.height = 420);

    const isStout = activeDrink?.style === 'stout';
    const bubbleCount = isStout ? 52 : 40;

    const bubbles = Array.from({ length: bubbleCount }, () => ({
      x: 50 + Math.random() * 220,
      y: 70 + Math.random() * 310,
      r: isStout ? 1 + Math.random() * 1.8 : 1.5 + Math.random() * 3.3,
      speed: isStout ? 0.5 + Math.random() * 1.0 : 1.0 + Math.random() * 2.0,
      wobble: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.55,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.wobble += 0.045;
        const currentX = b.x + Math.sin(b.wobble) * 2.4;

        if (b.y < 48) {
          b.y = 380;
          b.x = 55 + Math.random() * 210;
        }

        ctx.beginPath();
        ctx.arc(currentX, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = isStout
          ? `rgba(232, 213, 183, ${b.alpha * 0.68})`
          : `rgba(255, 248, 225, ${b.alpha})`;
        ctx.fill();
      });

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [activeDrink?.style]);

  const handleSelectPackage = (
    drink: DrinkPackage,
    tierKey: 'bucket1' | 'bucket2' | 'carton',
    price: string | null
  ) => {
    if (!price) return;
    const tierMap = {
      bucket1: { zh: '1 桶 (Bucket)', en: '1 Bucket' },
      bucket2: { zh: '2 桶组合 (2-Bucket Combo)', en: '2 Buckets Combo' },
      carton: { zh: '1 整箱 (Full Carton)', en: '1 Full Carton' },
    };
    selectBookingPreset(undefined, {
      brand: drink.brand,
      tierLabelZh: tierMap[tierKey].zh,
      tierLabelEn: tierMap[tierKey].en,
      price,
    });
  };

  const liquidBackground =
    activeDrink?.style === 'stout'
      ? 'linear-gradient(180deg, #2D1D14 0%, #160D09 45%, #0B0604 100%)'
      : `linear-gradient(180deg, ${
          activeDrink?.liquidColor || '#E5AC53'
        } 0%, #C88219 65%, #9B5B0B 100%)`;

  const foamBackground =
    activeDrink?.foamColor ||
    (activeDrink?.style === 'stout' ? '#E8D5B7' : '#FAF3E6');

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative bg-gradient-to-b from-[#130F0C] via-[#17120E] to-[#110D0A] text-[#FAF6F0] py-24 lg:py-32 border-t border-b border-[#E8D9C5]/10 overflow-hidden"
    >
      {/* Subtle warm radial earth glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 38%, rgba(229, 172, 83, 0.08), transparent 48%), radial-gradient(circle at 82% 72%, rgba(201, 100, 68, 0.06), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E8D9C5]/10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-3.5">
              {lang === 'zh'
                ? '02 · 冰镇生啤与欢聚套餐 · BEER & TABLE PACKAGES'
                : '02 · ICE-COLD BEER TOWERS & TABLE PACKAGES'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.22] text-[#FAF6F0] [text-wrap:balance]">
              {lang === 'zh'
                ? '随滚动倾注冰爽，为整桌兄弟与挚友备齐'
                : 'Poured ice-cold. Priced for the whole table.'}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-between gap-4 max-w-md">
            <p className="text-[15px] leading-[1.8] text-[#DECFC0]">
              {lang === 'zh'
                ? '上下滚动页面即可触发 GSAP 实时倾注与液位升降视效。点击任意桶装或整箱价格，即可一键加入下方 WhatsApp 预订清单。'
                : 'Scroll up or down to trigger GSAP real-time beer pouring and rising/falling glass levels. Click any price below to attach it directly to your reservation.'}
            </p>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5AC53] hover:text-[#F3D791] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {lang === 'zh' ? '在工作台修改酒水价格' : 'Edit Menu Prices in Studio'}
            </button>
          </div>
        </div>

        {/* Interactive GSAP Scrollytelling Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-12 items-start">
          {/* Left Sticky Column: GSAP Scroll-Triggered Dual Pint Pour Stage (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 earth-card text-[#FAF6F0] p-7 sm:p-8 rounded-3xl">
            {/* Top Status Strip inside Stage */}
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E8D9C5]/10">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.12em] text-[#E5AC53]">
                  {activeDrink?.style === 'stout'
                    ? lang === 'zh'
                      ? '醇厚黑麦世涛 · NITRO STOUT'
                      : 'NITROGEN ROASTED STOUT'
                    : lang === 'zh'
                    ? '冰爽黄金拉格 · GOLDEN LAGER'
                    : 'CHILLED GOLDEN LAGER'}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6F0] mt-1">
                  {activeDrink?.brand}
                </h3>
              </div>
              <div className="text-right font-mono tabular-nums">
                <div className="text-[11px] text-[#A69686]">
                  {scrollDirection === 'pouring'
                    ? lang === 'zh'
                      ? '倾注升起 · POURING'
                      : 'POURING UP'
                    : lang === 'zh'
                    ? '畅饮回落 · SIPPING'
                    : 'LEVEL FALLING'}
                </div>
                <div className="text-xl font-semibold text-[#E5AC53]">{fillPercent}%</div>
              </div>
            </div>

            {/* Interactive GSAP Dual Pint Glasses & Tap Pour Stage */}
            <div className="relative h-[340px] flex items-end justify-center pb-5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#17120E] via-[#110D0A] to-[#0B0806] border border-[#E8D9C5]/10">
              {/* Ambient Glow matching active beer */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    activeDrink?.style === 'stout'
                      ? 'radial-gradient(circle at 50% 65%, rgba(229, 172, 83, 0.14), transparent 65%)'
                      : 'radial-gradient(circle at 50% 60%, rgba(229, 172, 83, 0.26), transparent 68%)',
                }}
                aria-hidden="true"
              />

              {/* Parallax Floating Telemetry Left */}
              <div
                ref={leftTelemetryRef}
                className="absolute left-5 top-6 z-20 pointer-events-none"
              >
                <div className="text-[11px] text-[#A69686]">
                  {lang === 'zh' ? '酒精度' : 'ALC / VOL'}
                </div>
                <div className="text-sm font-mono font-semibold text-[#FAF6F0] tabular-nums">
                  {activeDrink?.abv || '5.0%'}
                </div>
                <div className="mt-3 text-[11px] text-[#A69686]">
                  {lang === 'zh' ? '侍酒温度' : 'SERVE TEMP'}
                </div>
                <div className="text-sm font-mono font-semibold text-[#E5AC53] tabular-nums">
                  {activeDrink?.temp || '2°C'}
                </div>
              </div>

              {/* Parallax Floating Price Callout Right */}
              <div
                ref={rightTelemetryRef}
                className="absolute right-5 bottom-6 z-20 text-right pointer-events-none"
              >
                <div className="text-[11px] text-[#A69686]">
                  {lang === 'zh' ? '单桶欢聚价' : '1 BUCKET'}
                </div>
                <div className="text-lg font-mono font-semibold text-[#E5AC53] tabular-nums">
                  {activeDrink?.bucket1}
                </div>
                <div className="mt-2 text-[11px] text-[#A69686]">
                  {lang === 'zh' ? '双桶特惠' : '2 BUCKETS'}
                </div>
                <div className="text-sm font-mono font-semibold text-[#FAF6F0] tabular-nums">
                  {activeDrink?.bucket2}
                </div>
              </div>

              {/* Draft Pour Stream from Top Tap into Primary Pint Glass */}
              <div
                ref={pourStreamRef}
                className="absolute top-0 left-[44%] -translate-x-1/2 w-2.5 z-10 rounded-full origin-top"
                style={{
                  height: `${Math.max(38, 100 - fillPercent * 0.48)}%`,
                  background:
                    activeDrink?.style === 'stout'
                      ? 'linear-gradient(to bottom, #E8D5B7, #2B1B12)'
                      : 'linear-gradient(to bottom, #FFF8E7, #E5AC53)',
                  opacity: fillPercent < 94 ? 0.88 : 0.22,
                }}
                aria-hidden="true"
              />

              {/* Dual Glasses Stage (Primary Pint + Companion Tasting Glass) */}
              <div className="relative z-10 flex items-end justify-center gap-3.5">
                {/* Primary Pint Glass */}
                <div className="relative w-[150px] h-[256px] flex flex-col justify-end">
                  <div
                    className="relative w-full h-full overflow-hidden border-2 border-[#FAF6F0]/30 rounded-b-[26px] rounded-t-[10px] shadow-[inset_0_0_24px_rgba(255,255,255,0.06)]"
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                    }}
                  >
                    {/* GSAP Scroll-Driven Liquid Column */}
                    <div
                      ref={primaryLiquidRef}
                      className="absolute bottom-0 left-0 right-0 will-change-[height]"
                      style={{
                        height: `${fillPercent}%`,
                        background: liquidBackground,
                      }}
                    >
                      <canvas
                        ref={canvasRef}
                        className="w-full h-full opacity-85 pointer-events-none"
                      />

                      {/* Creamy Foam Head Collar with Subtle Meniscus Wave */}
                      <div
                        ref={primaryFoamRef}
                        className="absolute top-0 left-0 right-0"
                        style={{
                          height: `${Math.max(18, Math.round(fillPercent * 0.24))}px`,
                          background: foamBackground,
                          boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                        }}
                      >
                        <div
                          className="absolute -bottom-1.5 left-0 right-0 h-2 opacity-80"
                          style={{
                            background: `radial-gradient(circle at 25% 0%, ${foamBackground} 40%, transparent 72%), radial-gradient(circle at 75% 0%, ${foamBackground} 40%, transparent 72%)`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Specular Glass Rim & Wall Highlights */}
                    <div
                      className="pointer-events-none absolute inset-y-3 left-3 w-2.5 bg-gradient-to-r from-white/25 to-transparent rounded-full"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-y-6 right-2.5 w-1.5 bg-gradient-to-l from-white/15 to-transparent rounded-full"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Companion Mug / Glass (Rises & Falls with Offset Parallax) */}
                <div className="relative w-[92px] h-[196px] hidden sm:flex flex-col justify-end opacity-90">
                  <div
                    className="relative w-full h-full overflow-hidden border border-[#FAF6F0]/25 rounded-b-[20px] rounded-t-[8px] shadow-inner"
                    style={{
                      background: 'rgba(255, 255, 255, 0.025)',
                    }}
                  >
                    <div
                      ref={companionLiquidRef}
                      className="absolute bottom-0 left-0 right-0 will-change-[height]"
                      style={{
                        height: `${Math.round(fillPercent * 0.88)}%`,
                        background: liquidBackground,
                      }}
                    >
                      <div
                        ref={companionFoamRef}
                        className="absolute top-0 left-0 right-0"
                        style={{
                          height: `${Math.max(
                            14,
                            Math.round(fillPercent * 0.88 * 0.22)
                          )}px`,
                          background: foamBackground,
                          boxShadow: '0 3px 10px rgba(0,0,0,0.22)',
                        }}
                      />
                    </div>

                    <div
                      className="pointer-events-none absolute inset-y-2.5 left-2 w-2 bg-gradient-to-r from-white/20 to-transparent rounded-full"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Brand Selector Tabs & Manual Pour Slider */}
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select beer brand">
                {drinks.map((d, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveIndex(idx);
                        setManualOverride(0.88);
                      }}
                      className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'btn-amber-gradient font-semibold'
                          : 'bg-[#14100C] text-[#DECFC0] hover:text-[#FAF6F0] border border-[#E8D9C5]/10'
                      }`}
                    >
                      {d.brand}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#DECFC0] leading-[1.78]">
                {lang === 'zh' ? activeDrink?.noteZh : activeDrink?.noteEn}
              </p>

              {/* Interactive Pour Level Control + Scroll Sync Reset */}
              <div className="pt-3 border-t border-[#E8D9C5]/10 flex items-center justify-between gap-3">
                <label
                  htmlFor="pour-range"
                  className="text-xs text-[#A69686] whitespace-nowrap shrink-0"
                >
                  {lang === 'zh' ? '液位升降控制' : 'Pour Level'}
                </label>
                <input
                  id="pour-range"
                  type="range"
                  min={24}
                  max={96}
                  value={fillPercent}
                  onChange={(e) => setManualOverride(Number(e.target.value) / 100)}
                  className="w-full accent-[#E5AC53] cursor-pointer h-1.5 bg-[#0D0A08] rounded-lg"
                />
                {manualOverride !== null && (
                  <button
                    type="button"
                    onClick={() => setManualOverride(null)}
                    className="text-[11px] text-[#E5AC53] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'zh' ? '跟随滚动' : 'Auto Scroll'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Warm Earth Drinks Matrix & Group Buffet Callout (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Active Selection Feedback Banner */}
            {selectedDrink && (
              <div className="p-4 earth-card text-[#FAF6F0] rounded-2xl flex flex-wrap items-center justify-between gap-4 !border-[#E5AC53]/50">
                <div className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E5AC53] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium">
                    {lang === 'zh'
                      ? `已选定酒水方案：${selectedDrink.brand} · ${selectedDrink.tierLabelZh} (${selectedDrink.price})`
                      : `Selected for your table: ${selectedDrink.brand} · ${selectedDrink.tierLabelEn} (${selectedDrink.price})`}
                  </span>
                </div>
                <a
                  href="#reserve"
                  className="text-xs font-semibold text-[#E5AC53] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  {lang === 'zh' ? '前往完成预订' : 'Complete Booking'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Rounded Warm Earth Drink Matrix */}
            <div className="earth-card rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#140F0C] text-[#DECFC0] text-xs border-b border-[#E8D9C5]/10">
                      <th className="py-4 px-6 font-semibold">
                        {lang === 'zh' ? '啤酒品牌与风味' : 'Brand & Flavor Profile'}
                      </th>
                      <th className="py-4 px-5 font-semibold border-l border-[#E8D9C5]/[0.07]">
                        {lang === 'zh' ? '1 桶 (Bucket)' : '1 Bucket'}
                      </th>
                      <th className="py-4 px-5 font-semibold border-l border-[#E8D9C5]/[0.07]">
                        {lang === 'zh' ? '2 桶组合 (Combo)' : '2 Buckets'}
                      </th>
                      <th className="py-4 px-5 font-semibold border-l border-[#E8D9C5]/[0.07]">
                        {lang === 'zh' ? '1 整箱 (Carton)' : '1 Carton'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8D9C5]/[0.08]">
                    {drinks.map((drink, idx) => {
                      const isRowActive = idx === activeIndex;
                      return (
                        <tr
                          key={drink.id}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`transition-colors ${
                            isRowActive ? 'bg-[#261E17]/90' : 'hover:bg-[#221A14]/70'
                          }`}
                        >
                          <td className="py-5 px-6 align-middle">
                            <div className="flex items-baseline justify-between gap-2">
                              <strong className="font-display text-lg sm:text-xl font-semibold text-[#FAF6F0]">
                                {drink.brand}
                              </strong>
                              <span className="text-xs font-mono text-[#A69686] tabular-nums">
                                {drink.abv}
                              </span>
                            </div>
                            <div className="text-xs text-[#DECFC0] mt-1 leading-relaxed">
                              {lang === 'zh' ? drink.taglineZh : drink.taglineEn}
                            </div>
                          </td>

                          {/* 1 Bucket Button Cell */}
                          <td className="py-4 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectPackage(drink, 'bucket1', drink.bucket1)
                              }
                              className="group w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                            >
                              <div className="font-mono text-base sm:text-lg font-semibold text-[#FAF6F0] group-hover:text-[#0D0A08] tabular-nums">
                                {drink.bucket1}
                              </div>
                              <div className="text-[11px] text-[#A69686] group-hover:text-[#0D0A08]/80 mt-0.5 whitespace-nowrap">
                                {lang === 'zh' ? '+ 加入预订' : '+ Select'}
                              </div>
                            </button>
                          </td>

                          {/* 2 Buckets Combo Button Cell */}
                          <td className="py-4 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectPackage(drink, 'bucket2', drink.bucket2)
                              }
                              className="group w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                            >
                              <div className="font-mono text-base sm:text-lg font-semibold text-[#E5AC53] group-hover:text-[#0D0A08] tabular-nums">
                                {drink.bucket2}
                              </div>
                              <div className="text-[11px] text-[#E5AC53]/85 group-hover:text-[#0D0A08]/80 font-medium mt-0.5 whitespace-nowrap">
                                {lang === 'zh' ? '人气双桶 · 选入' : 'Popular · Select'}
                              </div>
                            </button>
                          </td>

                          {/* 1 Carton Button Cell */}
                          <td className="py-4 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                            {drink.carton ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectPackage(drink, 'carton', drink.carton)
                                }
                                className="group w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                              >
                                <div className="font-mono text-base sm:text-lg font-semibold text-[#FAF6F0] group-hover:text-[#0D0A08] tabular-nums">
                                  {drink.carton}
                                </div>
                                <div className="text-[11px] text-[#A69686] group-hover:text-[#0D0A08]/80 mt-0.5 whitespace-nowrap">
                                  {lang === 'zh' ? '整箱欢聚 · 选入' : 'Full Case · Select'}
                                </div>
                              </button>
                            ) : (
                              <span className="font-mono text-sm text-[#A69686] px-3.5">
                                —
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#A69686] px-1">
              <p>
                {lang === 'zh'
                  ? '* 价格来自店内现有酒水单；点击任一价格即可带入下方预订表单。'
                  : '* Prices reflect current in-store menu. Click any price to pre-fill your WhatsApp table reservation.'}
              </p>
              <span>
                {lang === 'zh' ? '支持存酒与整晚加冰续桶' : 'Bottle keep & ice refills included'}
              </span>
            </div>

            {/* Warm Earth Gradient VIP PR & Group Buffet Card */}
            <div className="earth-card rounded-3xl grid grid-cols-1 md:grid-cols-12 overflow-hidden !border-[#E5AC53]/25">
              <div className="md:col-span-5 relative min-h-[240px] bg-[#140F0C]">
                <img
                  src={data.assets.groupBuffet}
                  alt={
                    lang === 'zh'
                      ? 'Wonderful 9 聚会自助餐与派对服务'
                      : 'Wonderful 9 group buffet and VIP party service'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                <div className="text-xs font-semibold tracking-[0.12em] text-[#E5AC53] mb-2">
                  {lang === 'zh'
                    ? 'VIP PR & GROUP NIGHTS · 派对与包场定制'
                    : 'VIP PR & GROUP PACKAGES'}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] leading-[1.3]">
                  {lang === 'zh'
                    ? '点好整箱冰啤，再约美女 PR 助兴或定制热食自助餐？'
                    : 'Pairing beer cartons with VIP PR hostesses or a hot buffet?'}
                </h3>
                <p className="text-sm text-[#DECFC0] mt-3 leading-[1.78]">
                  {lang === 'zh'
                    ? '无论是生日包场、兄弟聚会还是商务招待，可直接预约美女 PR 驻台互动或定制多人热食自助餐。'
                    : 'Hosting a birthday takeover or group night out? Reserve our PR hostess team or custom hot buffet trays alongside your drink packages.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => selectBookingPreset('vip-pr')}
                    className="px-5 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'zh' ? '预订美女 PR 派对桌位' : 'Book VIP PR Table'}
                  </button>
                  <button
                    type="button"
                    onClick={() => selectBookingPreset('buffet')}
                    className="px-5 py-2.5 border border-[#E8D9C5]/20 text-[#FAF6F0] rounded-xl text-xs font-medium hover:border-[#E5AC53] hover:text-[#E5AC53] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'zh' ? '咨询自助餐与包场' : 'Inquire Buffet & Event'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
