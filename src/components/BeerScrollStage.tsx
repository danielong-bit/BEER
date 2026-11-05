import React, { useState } from 'react';
import { useSiteData, DrinkPackage } from '../context/SiteDataContext';
import { ResilientImage } from './ResilientImage';
import { Check, ArrowUpRight, SlidersHorizontal } from 'lucide-react';

export const BeerScrollStage: React.FC = () => {
  const {
    data,
    lang,
    selectedDrink,
    selectBookingPreset,
    setIsAdminOpen,
  } = useSiteData();

  const [activeIndex, setActiveIndex] = useState(0);
  const drinks = data.drinks.length > 0 ? data.drinks : [];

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

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#130F0C] via-[#17120E] to-[#110D0A] text-[#FAF6F0] py-12 sm:py-16 lg:py-24 border-t border-b border-[#E8D9C5]/10 overflow-hidden"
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

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 pb-6 sm:pb-8 border-b border-[#E8D9C5]/10">
          <div className="max-w-2xl">
            <div className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#E5AC53] mb-2 sm:mb-3">
              {lang === 'zh'
                ? '02 · 冰镇生啤与欢聚套餐 · BEER & TABLE PACKAGES'
                : '02 · ICE-COLD BEER BUCKETS & TABLE PACKAGES'}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold tracking-tight leading-[1.24] text-[#FAF6F0] [text-wrap:balance]">
              {lang === 'zh'
                ? '冰桶生啤与整箱欢聚价，为整桌兄弟与挚友备齐'
                : 'Poured ice-cold. Priced for the whole table.'}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-between gap-3 max-w-md">
            <p className="text-xs sm:text-[15px] leading-[1.75] text-[#DECFC0]">
              {lang === 'zh'
                ? '点击任意桶装、双桶组合或整箱价格，即可一键带入下方 WhatsApp 预订清单。'
                : 'Tap any bucket, 2-bucket combo, or full carton price below to attach it directly to your reservation.'}
            </p>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5AC53] hover:text-[#F3D791] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {lang === 'zh' ? '在工作台修改酒水价格' : 'Edit Menu Prices in Studio'}
            </button>
          </div>
        </div>

        {/* Active Selection Feedback Banner */}
        {selectedDrink && (
          <div className="mt-6 p-3.5 sm:p-4 earth-card text-[#FAF6F0] rounded-2xl flex flex-wrap items-center justify-between gap-3 !border-[#E5AC53]/50">
            <div className="flex items-center gap-2.5">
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

        {/* Main 12-Col Layout: Beer Pricing (7 cols) + VIP PR & Buffet Card (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-6 sm:pt-8 items-stretch">
          {/* Left 7 Cols: Mobile Card Grid + Desktop Table */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            {/* MOBILE-OPTIMIZED BEER CARDS (Zero horizontal scrolling on phone) */}
            <div className="md:hidden space-y-3.5">
              {drinks.map((drink) => (
                <div
                  key={drink.id}
                  className="earth-card rounded-2xl p-4 border border-[#E8D9C5]/10"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#FAF6F0]">
                      {drink.brand}
                    </h3>
                    <span className="text-xs font-mono text-[#E5AC53] tabular-nums">
                      ABV {drink.abv} · {drink.temp}
                    </span>
                  </div>
                  <p className="text-xs text-[#DECFC0] mt-1">
                    {lang === 'zh' ? drink.taglineZh : drink.taglineEn}
                  </p>

                  {/* 3-Column Tap-to-Select Price Buttons */}
                  <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3 border-t border-[#E8D9C5]/10">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPackage(drink, 'bucket1', drink.bucket1)
                      }
                      className="p-2.5 rounded-xl bg-[#120E0B] border border-[#E8D9C5]/12 active:bg-[#E5AC53] active:text-[#0D0A08] text-left transition-colors cursor-pointer"
                    >
                      <div className="text-[10px] text-[#A69686]">
                        {lang === 'zh' ? '1 桶欢聚' : '1 Bucket'}
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#FAF6F0] mt-0.5 tabular-nums">
                        {drink.bucket1}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPackage(drink, 'bucket2', drink.bucket2)
                      }
                      className="p-2.5 rounded-xl bg-[#241B14] border border-[#E5AC53]/35 active:bg-[#E5AC53] active:text-[#0D0A08] text-left transition-colors cursor-pointer"
                    >
                      <div className="text-[10px] text-[#E5AC53] font-medium">
                        {lang === 'zh' ? '2 桶人气' : '2 Buckets'}
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#E5AC53] mt-0.5 tabular-nums">
                        {drink.bucket2}
                      </div>
                    </button>

                    {drink.carton ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectPackage(drink, 'carton', drink.carton)
                        }
                        className="p-2.5 rounded-xl bg-[#120E0B] border border-[#E8D9C5]/12 active:bg-[#E5AC53] active:text-[#0D0A08] text-left transition-colors cursor-pointer"
                      >
                        <div className="text-[10px] text-[#A69686]">
                          {lang === 'zh' ? '1 整箱' : '1 Carton'}
                        </div>
                        <div className="font-mono text-sm font-semibold text-[#FAF6F0] mt-0.5 tabular-nums">
                          {drink.carton}
                        </div>
                      </button>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-[#120E0B]/50 border border-[#E8D9C5]/[0.06] flex flex-col justify-center">
                        <div className="text-[10px] text-[#A69686]">
                          {lang === 'zh' ? '1 整箱' : '1 Carton'}
                        </div>
                        <div className="font-mono text-xs text-[#8A7B6D] mt-0.5">
                          —
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP TABLE VIEW */}
            <div className="hidden md:block earth-card rounded-3xl overflow-hidden">
              <table className="w-full border-collapse text-left">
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
                        <td className="py-4.5 px-6 align-middle">
                          <div className="flex items-baseline justify-between gap-2">
                            <strong className="font-display text-lg font-semibold text-[#FAF6F0]">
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

                        <td className="py-3.5 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectPackage(drink, 'bucket1', drink.bucket1)
                            }
                            className="group w-full text-left py-2 px-3 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                          >
                            <div className="font-mono text-base font-semibold text-[#FAF6F0] group-hover:text-[#0D0A08] tabular-nums">
                              {drink.bucket1}
                            </div>
                            <div className="text-[11px] text-[#A69686] group-hover:text-[#0D0A08]/80 mt-0.5 whitespace-nowrap">
                              {lang === 'zh' ? '+ 加入预订' : '+ Select'}
                            </div>
                          </button>
                        </td>

                        <td className="py-3.5 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectPackage(drink, 'bucket2', drink.bucket2)
                            }
                            className="group w-full text-left py-2 px-3 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                          >
                            <div className="font-mono text-base font-semibold text-[#E5AC53] group-hover:text-[#0D0A08] tabular-nums">
                              {drink.bucket2}
                            </div>
                            <div className="text-[11px] text-[#E5AC53]/85 group-hover:text-[#0D0A08]/80 font-medium mt-0.5 whitespace-nowrap">
                              {lang === 'zh' ? '人气双桶 · 选入' : 'Popular · Select'}
                            </div>
                          </button>
                        </td>

                        <td className="py-3.5 px-4 border-l border-[#E8D9C5]/[0.07] align-middle">
                          {drink.carton ? (
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectPackage(drink, 'carton', drink.carton)
                              }
                              className="group w-full text-left py-2 px-3 rounded-xl hover:bg-[#E5AC53] hover:text-[#0D0A08] transition-all cursor-pointer"
                            >
                              <div className="font-mono text-base font-semibold text-[#FAF6F0] group-hover:text-[#0D0A08] tabular-nums">
                                {drink.carton}
                              </div>
                              <div className="text-[11px] text-[#A69686] group-hover:text-[#0D0A08]/80 mt-0.5 whitespace-nowrap">
                                {lang === 'zh' ? '整箱欢聚 · 选入' : 'Full Case · Select'}
                              </div>
                            </button>
                          ) : (
                            <span className="font-mono text-sm text-[#A69686] px-3">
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

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A69686] px-1">
              <p>
                {lang === 'zh'
                  ? '* 点击任意价格即可直接带入下方 WhatsApp 预订表单。'
                  : '* Tap any price to pre-fill your WhatsApp table reservation.'}
              </p>
              <span>
                {lang === 'zh' ? '支持免费存酒与整晚加冰续桶' : 'Bottle keep & ice refills included'}
              </span>
            </div>
          </div>

          {/* Right 5 Cols: VIP PR & Group Buffet Companion Card (Image Uncovered on Top, Content Below) */}
          <div className="lg:col-span-5 earth-card rounded-2xl sm:rounded-3xl flex flex-col overflow-hidden !border-[#E5AC53]/25">
            <div className="relative aspect-[16/9] w-full bg-[#140F0C] overflow-hidden border-b border-[#E8D9C5]/10">
              <ResilientImage
                src={data.assets.groupBuffet}
                alt={
                  lang === 'zh'
                    ? 'Wonderful 9 聚会自助餐与派对服务'
                    : 'Wonderful 9 group buffet and VIP party service'
                }
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5">
                <span className="px-3 py-1 rounded-lg bg-[#0D0A08]/80 backdrop-blur-md border border-[#E8D9C5]/15 text-[11px] font-semibold tracking-[0.08em] text-[#E5AC53]">
                  {lang === 'zh' ? 'VIP PR & 自助包场' : 'VIP PR & GROUP BUFFET'}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#1B1510] to-[#130E0B]">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0] leading-[1.3]">
                  {lang === 'zh'
                    ? '点好整箱冰啤，再约美女 PR 助兴或定制热食自助餐？'
                    : 'Pairing beer cartons with VIP PR hostesses or a hot buffet?'}
                </h3>
                <p className="text-xs sm:text-sm text-[#DECFC0] mt-2.5 leading-[1.75]">
                  {lang === 'zh'
                    ? '无论是生日包场、兄弟聚会还是商务招待，可直接预约美女 PR 驻台祝酒摇骰，或定制多人热食自助餐盘。'
                    : 'Hosting a birthday takeover or group night out? Reserve our PR hostess team or custom hot buffet trays alongside your drink packages.'}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E8D9C5]/10 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => selectBookingPreset('vip-pr')}
                  className="flex-1 sm:flex-initial px-4 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  {lang === 'zh' ? '预订美女 PR 桌位' : 'Book VIP PR Table'}
                </button>
                <button
                  type="button"
                  onClick={() => selectBookingPreset('buffet')}
                  className="flex-1 sm:flex-initial px-4 py-2.5 border border-[#E8D9C5]/20 text-[#FAF6F0] rounded-xl text-xs font-medium hover:border-[#E5AC53] hover:text-[#E5AC53] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'zh' ? '咨询自助餐与包场' : 'Inquire Buffet'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
