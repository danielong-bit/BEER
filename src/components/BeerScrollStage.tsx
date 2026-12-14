import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSiteData, DrinkPackage } from '../context/SiteDataContext';
import { ResilientImage } from './ResilientImage';
import {
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Users,
  ThermometerSnowflake,
  Flame,
  Sparkles,
} from 'lucide-react';

export const BeerScrollStage: React.FC = () => {
  const {
    data,
    lang,
    tableTab,
    tabTotalRM,
    tabCount,
    addToTab,
    updateTabQty,
    clearTab,
    selectBookingPreset,
  } = useSiteData();

  const drinks = data.drinks;
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPax, setSplitPax] = useState(4);

  const safeIndex = drinks.length > 0 ? Math.min(activeIndex, drinks.length - 1) : 0;
  const activeDrink: DrinkPackage | undefined = drinks[safeIndex];

  const getQtyInTab = (drinkId: string, tierKey: 'bucket1' | 'bucket2' | 'carton') => {
    const found = tableTab.find((i) => i.key === `${drinkId}__${tierKey}`);
    return found ? found.qty : 0;
  };

  const perPersonRM = splitPax > 0 && tabTotalRM > 0 ? Math.ceil(tabTotalRM / splitPax) : 0;

  return (
    <section
      id="menu"
      className="relative py-14 sm:py-22 border-t border-b border-[#FAF0E0]/[0.07] overflow-hidden"
    >
      {/* Ambient Liquid Gold Backlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: activeDrink
            ? `radial-gradient(ellipse 55% 45% at 22% 45%, ${activeDrink.liquidColor}24, transparent 68%)`
            : undefined,
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Minimalist Header + Brand Quick Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
              {lang === 'zh' ? '冰镇生啤' : 'Ice-Cold Tap'}
            </h2>
            <span className="px-2.5 py-1 rounded-full glass-pill text-[11px] font-mono text-[#F0B857]">
              1°C – 4°C
            </span>
          </div>

          {/* Interactive Brand Pill Bar */}
          <div className="flex items-center gap-1.5 p-1 glass-pill rounded-2xl overflow-x-auto max-w-full no-scrollbar">
            {drinks.map((drink, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    active ? 'btn-gold font-semibold' : 'text-[#CBBBA8] hover:text-[#FAF6F0]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full border border-white/25 shrink-0"
                    style={{ backgroundColor: drink.liquidColor }}
                  />
                  <span>{drink.brand}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 12-Col Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT 4 COLS: Photorealistic Ice-Cold Beer Studio Showcase (Zero Fake SVG) */}
          {activeDrink && (
            <div className="lg:col-span-4 relative rounded-[28px] overflow-hidden border border-[#FAF0E0]/14 bg-[#0B0907] min-h-[440px] sm:min-h-[490px] flex flex-col justify-between shadow-2xl">
              {/* Full-Bleed Real Photorealistic Beer Photo with Smooth Crossfade */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDrink.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ResilientImage
                    src={activeDrink.image || 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq'}
                    alt={activeDrink.brand}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#070605]/25 to-[#070605]/45"
                    aria-hidden="true"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Floating Spec Chips */}
              <div className="relative z-10 p-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#FAF6F0]">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-[#7DD3FC]" />
                  {activeDrink.temp}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#F0B857]">
                  ABV {activeDrink.abv}
                </span>
              </div>

              {/* Bottom Brand Info + 1-Tap Quick Add */}
              <div className="relative z-10 p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF6F0] drop-shadow">
                    {activeDrink.brand}
                  </h3>
                  {activeDrink.featured && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#F0B857]/25 backdrop-blur-md border border-[#F0B857]/50 text-[#F0B857] text-[10px] font-semibold">
                      <Flame className="w-3 h-3" />
                      HOT
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#E5D5C0] mt-1">
                  {lang === 'zh' ? activeDrink.taglineZh : activeDrink.taglineEn}
                </p>

                <button
                  type="button"
                  disabled={activeDrink.soldOut}
                  onClick={() => addToTab(activeDrink, 'bucket2')}
                  className="mt-4 w-full py-3.5 px-4 rounded-2xl btn-gold text-xs font-semibold flex items-center justify-between cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>
                    {activeDrink.soldOut
                      ? lang === 'zh'
                        ? '今日已售罄'
                        : 'Sold Out'
                      : lang === 'zh'
                      ? '+ 加入 2 桶组合'
                      : '+ Add 2 Buckets'}
                  </span>
                  <span className="font-mono font-bold">{activeDrink.bucket2}</span>
                </button>
              </div>
            </div>
          )}

          {/* RIGHT 8 COLS: Tactile Drink Cards + Live Table Tab & Split Calculator */}
          <div className="lg:col-span-8 space-y-4">
            {/* Drink Matrix Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {drinks.map((drink, idx) => {
                const isSelectedBrand = idx === safeIndex;
                const q1 = getQtyInTab(drink.id, 'bucket1');
                const q2 = getQtyInTab(drink.id, 'bucket2');
                const qc = getQtyInTab(drink.id, 'carton');

                return (
                  <div
                    key={drink.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`bento-card rounded-[24px] p-4 sm:p-5 flex flex-col justify-between transition-all ${
                      isSelectedBrand ? '!border-[#F0B857]/60' : ''
                    } ${drink.soldOut ? 'opacity-55' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#0B0907] border border-[#FAF0E0]/15 shrink-0">
                          <ResilientImage
                            src={drink.image || 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq'}
                            alt={drink.brand}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-lg font-semibold text-[#FAF6F0] truncate">
                              {drink.brand}
                            </h3>
                            {drink.featured && (
                              <span className="px-1.5 py-0.5 rounded-md bg-[#F0B857]/20 text-[#F0B857] text-[10px] font-semibold">
                                TOP
                              </span>
                            )}
                            {drink.soldOut && (
                              <span className="px-1.5 py-0.5 rounded-md bg-[#E57358]/20 text-[#E57358] text-[10px] font-semibold">
                                {lang === 'zh' ? '售罄' : 'OUT'}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#8A7B6C] truncate">
                            {lang === 'zh' ? drink.taglineZh : drink.taglineEn}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[#8A7B6C] shrink-0">
                        {drink.abv}
                      </span>
                    </div>

                    {/* 3 Tactile Tier Buttons */}
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {/* 1 Bucket */}
                      <button
                        type="button"
                        disabled={drink.soldOut}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToTab(drink, 'bucket1');
                        }}
                        className={`relative p-2.5 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed ${
                          q1 > 0
                            ? 'bg-[#F0B857]/16 border-[#F0B857] text-[#FAF6F0]'
                            : 'bg-[#0C0A08] border-[#FAF0E0]/10 hover:border-[#F0B857]/60 text-[#FAF6F0]'
                        }`}
                      >
                        <div className="text-[10px] text-[#8A7B6C]">
                          {lang === 'zh' ? '1 桶' : '1 Bkt'}
                        </div>
                        <div className="font-mono text-sm font-semibold mt-0.5">
                          {drink.bucket1}
                        </div>
                        {q1 > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full btn-gold text-[10px] font-bold flex items-center justify-center">
                            {q1}
                          </span>
                        )}
                      </button>

                      {/* 2 Buckets */}
                      <button
                        type="button"
                        disabled={drink.soldOut}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToTab(drink, 'bucket2');
                        }}
                        className={`relative p-2.5 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed ${
                          q2 > 0
                            ? 'bg-[#F0B857]/22 border-[#F0B857] text-[#F0B857]'
                            : 'bg-[#1D1610] border-[#F0B857]/35 hover:border-[#F0B857] text-[#F0B857]'
                        }`}
                      >
                        <div className="text-[10px] text-[#F0B857]/85 font-medium">
                          {lang === 'zh' ? '2 桶' : '2 Bkts'}
                        </div>
                        <div className="font-mono text-sm font-bold mt-0.5">
                          {drink.bucket2}
                        </div>
                        {q2 > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full btn-gold text-[10px] font-bold flex items-center justify-center">
                            {q2}
                          </span>
                        )}
                      </button>

                      {/* 1 Carton */}
                      {drink.carton ? (
                        <button
                          type="button"
                          disabled={drink.soldOut}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToTab(drink, 'carton');
                          }}
                          className={`relative p-2.5 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed ${
                            qc > 0
                              ? 'bg-[#F0B857]/16 border-[#F0B857] text-[#FAF6F0]'
                              : 'bg-[#0C0A08] border-[#FAF0E0]/10 hover:border-[#F0B857]/60 text-[#FAF6F0]'
                          }`}
                        >
                          <div className="text-[10px] text-[#8A7B6C]">
                            {lang === 'zh' ? '1 整箱' : 'Carton'}
                          </div>
                          <div className="font-mono text-sm font-semibold mt-0.5">
                            {drink.carton}
                          </div>
                          {qc > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full btn-gold text-[10px] font-bold flex items-center justify-center">
                              {qc}
                            </span>
                          )}
                        </button>
                      ) : (
                        <div className="p-2.5 rounded-xl bg-[#0C0A08]/40 border border-[#FAF0E0]/[0.05] flex flex-col justify-center">
                          <div className="text-[10px] text-[#6E6053]">
                            {lang === 'zh' ? '1 整箱' : 'Carton'}
                          </div>
                          <div className="font-mono text-xs text-[#6E6053] mt-0.5">—</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Live Table Tab + AA Split Calculator */}
            <AnimatePresence mode="wait">
              {tabCount > 0 ? (
                <motion.div
                  key="active-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="glass-panel rounded-[24px] p-5 border-[#F0B857]/40 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F0B857]" />
                      <span className="text-sm font-semibold text-[#FAF6F0]">
                        {lang === 'zh' ? '今晚酒水清单' : 'Your Table Tab'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F0B857]/15 text-[#F0B857] font-mono text-xs font-semibold">
                        {tabCount}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearTab}
                      className="inline-flex items-center gap-1 text-xs text-[#8A7B6C] hover:text-[#E57358] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '清空' : 'Clear'}</span>
                    </button>
                  </div>

                  {/* Selected Items with +/- Steppers */}
                  <div className="space-y-2">
                    {tableTab.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#0B0907]/85 border border-[#FAF0E0]/[0.07]"
                      >
                        <div className="min-w-0">
                          <span className="text-xs sm:text-sm font-semibold text-[#FAF6F0]">
                            {item.brand}
                          </span>
                          <span className="text-xs text-[#8A7B6C] ml-2">
                            {lang === 'zh' ? item.tierLabelZh : item.tierLabelEn}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-xs sm:text-sm font-semibold text-[#F0B857]">
                            RM{item.unitPriceNum * item.qty}
                          </span>
                          <div className="flex items-center gap-1 bg-[#18130F] rounded-lg p-0.5 border border-[#FAF0E0]/10">
                            <button
                              type="button"
                              onClick={() => updateTabQty(item.key, -1)}
                              className="w-6 h-6 rounded-md flex items-center justify-center text-[#CBBBA8] hover:text-[#FAF6F0] hover:bg-[#FAF6F0]/10 cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center font-mono text-xs font-semibold text-[#FAF6F0]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateTabQty(item.key, 1)}
                              className="w-6 h-6 rounded-md flex items-center justify-center text-[#CBBBA8] hover:text-[#FAF6F0] hover:bg-[#FAF6F0]/10 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive AA Split-the-Bill Slider + CTA */}
                  <div className="pt-3 border-t border-[#FAF0E0]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#CBBBA8] shrink-0">
                        <Users className="w-4 h-4 text-[#F0B857]" />
                        <span className="font-mono font-semibold text-[#FAF6F0]">
                          {splitPax} {lang === 'zh' ? '人' : 'pax'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={20}
                        value={splitPax}
                        onChange={(e) => setSplitPax(Number(e.target.value))}
                        aria-label="Split party size"
                        className="w-full max-w-[160px] accent-[#F0B857] cursor-pointer"
                      />
                      <div className="font-mono text-xs text-[#F0B857] shrink-0">
                        ≈ RM{perPersonRM}/{lang === 'zh' ? '人' : 'pax'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="text-right">
                        <div className="text-[10px] text-[#8A7B6C] uppercase tracking-wider">
                          Total
                        </div>
                        <div className="font-mono text-lg font-bold text-[#FAF6F0]">
                          RM{tabTotalRM}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => selectBookingPreset()}
                        className="px-5 py-2.5 rounded-xl btn-gold text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <span>{lang === 'zh' ? '带入订台' : 'Reserve Tab'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-perk-strip"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-3 gap-2.5"
                >
                  {[
                    { zh: '免费存酒', en: 'Bottle Keep' },
                    { zh: '无限续冰', en: 'Free Ice Refills' },
                    { zh: '可配美女 PR', en: 'VIP PR Ready' },
                  ].map((perk, i) => (
                    <div
                      key={i}
                      className="glass-pill rounded-2xl py-3 px-3 text-center text-xs font-medium text-[#CBBBA8]"
                    >
                      {lang === 'zh' ? perk.zh : perk.en}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
