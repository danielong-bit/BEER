import React, { useState, useMemo, useEffect } from 'react';
import { useSiteData, ExperienceCategory } from '../context/SiteDataContext';
import {
  MessageCircle,
  Phone,
  Copy,
  Check,
  Minus,
  Plus,
  Sparkles,
  Mic2,
  CircleDot,
  Utensils,
  Beer,
  ArrowRight,
  X,
  Calendar,
} from 'lucide-react';

const ZONE_OPTIONS: {
  id: ExperienceCategory | 'dining';
  zh: string;
  en: string;
  icon: React.ReactNode;
}[] = [
  { id: 'vip-pr', zh: '美女 PR 卡座', en: 'VIP PR', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'karaoke', zh: '开放麦唱 K', en: 'Karaoke', icon: <Mic2 className="w-4 h-4" /> },
  { id: 'snooker', zh: '霓虹桌球', en: 'Snooker', icon: <CircleDot className="w-4 h-4" /> },
  { id: 'buffet', zh: '自助包场', en: 'Buffet', icon: <Utensils className="w-4 h-4" /> },
  { id: 'dining', zh: '大厅聚会', en: 'Lounge', icon: <Beer className="w-4 h-4" /> },
];

const TIME_SLOTS = ['15:30', '17:30', '18:30', '19:30', '20:30', '21:30', '22:30', '23:30'];

function formatDateOffset(daysOffset: number): string {
  const d = new Date(Date.now() + daysOffset * 86_400_000);
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kuala_Lumpur',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

export const BookingConcierge: React.FC = () => {
  const {
    data,
    lang,
    selectedZone,
    setSelectedZone,
    selectedEventId,
    setSelectedEventId,
    tableTab,
    tabTotalRM,
    addToTab,
    clearTab,
    showToast,
  } = useSiteData();

  const todayStr = useMemo(() => formatDateOffset(0), []);
  const tomorrowStr = useMemo(() => formatDateOffset(1), []);

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [partyCount, setPartyCount] = useState<number>(4);
  const [isLargeGroup, setIsLargeGroup] = useState(false);
  const [bookingDate, setBookingDate] = useState(todayStr);
  const [bookingTime, setBookingTime] = useState('20:30');
  const [bookingNote, setBookingNote] = useState('');
  const [copied, setCopied] = useState(false);

  const activeEvents = useMemo(
    () => (data.events || []).filter((e) => e.active),
    [data.events]
  );

  const selectedEvent = useMemo(
    () => activeEvents.find((e) => e.id === selectedEventId) || null,
    [activeEvents, selectedEventId]
  );

  useEffect(() => {
    if (selectedEvent) {
      if (selectedEvent.dateIso) setBookingDate(selectedEvent.dateIso);
      setBookingTime('18:30');
    }
  }, [selectedEvent]);

  const zoneLabel = useMemo(() => {
    const found = ZONE_OPTIONS.find((z) => z.id === selectedZone);
    return found ? (lang === 'zh' ? found.zh : found.en) : 'VIP PR';
  }, [selectedZone, lang]);

  const formattedMessage = useMemo(() => {
    const drinksLine =
      tableTab.length > 0
        ? tableTab
            .map(
              (i) =>
                `${i.brand} ${lang === 'zh' ? i.tierLabelZh : i.tierLabelEn} x${i.qty} (RM${
                  i.unitPriceNum * i.qty
                })`
            )
            .join(' + ') + ` [Est. RM${tabTotalRM}]`
        : lang === 'zh'
        ? '到店选酒'
        : 'Decide at venue';

    const paxText = isLargeGroup
      ? lang === 'zh'
        ? '12+ 位 (大型聚会)'
        : '12+ guests (Large Group)'
      : lang === 'zh'
      ? `${partyCount} 位`
      : `${partyCount} guests`;

    const eventLine = selectedEvent
      ? lang === 'zh'
        ? `活动：${selectedEvent.titleZh} (${selectedEvent.dateDisplayZh})`
        : `Event: ${selectedEvent.titleEn} (${selectedEvent.dateDisplayEn})`
      : null;

    if (lang === 'zh') {
      return [
        `你好 ${data.venue.name}，我想订台：`,
        ...(eventLine ? [eventLine] : []),
        `区域：${zoneLabel}`,
        `日期：${bookingDate} · ${bookingTime}`,
        `人数：${paxText}`,
        `酒水：${drinksLine}`,
        `称呼：${guestName || '（待填）'}`,
        `电话：${guestPhone || '（待填）'}`,
        ...(bookingNote.trim() ? [`备注：${bookingNote.trim()}`] : []),
      ].join('\n');
    }

    return [
      `Hi ${data.venue.name}, table booking:`,
      ...(eventLine ? [eventLine] : []),
      `Zone: ${zoneLabel}`,
      `When: ${bookingDate} · ${bookingTime}`,
      `Party: ${paxText}`,
      `Drinks: ${drinksLine}`,
      `Name: ${guestName || '(Pending)'}`,
      `Phone: ${guestPhone || '(Pending)'}`,
      ...(bookingNote.trim() ? [`Note: ${bookingNote.trim()}`] : []),
    ].join('\n');
  }, [
    lang,
    data.venue.name,
    selectedEvent,
    zoneLabel,
    bookingDate,
    bookingTime,
    partyCount,
    isLargeGroup,
    tableTab,
    tabTotalRM,
    guestName,
    guestPhone,
    bookingNote,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waBase = `https://wa.me/${data.venue.whatsappNumber.replace(/[^0-9]/g, '')}`;
    window.open(
      `${waBase}?text=${encodeURIComponent(formattedMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(formattedMessage);
    setCopied(true);
    showToast(lang === 'zh' ? '已复制订台信息' : 'Booking copied');
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="reserve"
      className="py-14 sm:py-22 border-t border-b border-[#FAF0E0]/[0.07]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 mb-7">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FAF6F0]">
            {lang === 'zh' ? '立即订台' : 'Book a Table'}
          </h2>
          <a
            href={`tel:${data.venue.phoneInt}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full glass-pill text-xs font-mono text-[#F0B857] hover:border-[#F0B857]/60 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{data.venue.phoneDisplay}</span>
          </a>
        </div>

        <div className="glass-panel rounded-[28px] sm:rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT 7 COLS: Tactile Interactive Composer */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-5 sm:p-8 lg:p-10 space-y-5 border-b lg:border-b-0 lg:border-r border-[#FAF0E0]/[0.08]"
          >
            {/* Active Special Events Quick Selector */}
            {activeEvents.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeEvents.map((evt) => {
                  const isSel = selectedEventId === evt.id;
                  return (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => {
                        if (isSel) {
                          setSelectedEventId(null);
                        } else {
                          setSelectedEventId(evt.id);
                          setSelectedZone('buffet');
                          setBookingDate(evt.dateIso);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                        isSel
                          ? 'btn-gold border-transparent font-semibold'
                          : 'bg-[#0C0A08] border-[#FAF0E0]/15 text-[#E5D5C0] hover:border-[#F0B857]'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? evt.badgeZh : evt.badgeEn}</span>
                      {isSel && <X className="w-3 h-3 ml-0.5" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Zone Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {ZONE_OPTIONS.map((z) => {
                const active = selectedZone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZone(z.id)}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'btn-gold border-transparent font-semibold'
                        : 'bg-[#0C0A08] border-[#FAF0E0]/10 text-[#CBBBA8] hover:border-[#F0B857]/50 hover:text-[#FAF6F0]'
                    }`}
                  >
                    {z.icon}
                    <span className="truncate max-w-full">
                      {lang === 'zh' ? z.zh : z.en}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Date + Party Size Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Quick Date Pills + Picker */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEventId(null);
                    setBookingDate(todayStr);
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    bookingDate === todayStr
                      ? 'bg-[#F0B857]/18 border-[#F0B857] text-[#F0B857] font-semibold'
                      : 'bg-[#0C0A08] border-[#FAF0E0]/10 text-[#CBBBA8]'
                  }`}
                >
                  {lang === 'zh' ? '今晚' : 'Tonight'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEventId(null);
                    setBookingDate(tomorrowStr);
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    bookingDate === tomorrowStr
                      ? 'bg-[#F0B857]/18 border-[#F0B857] text-[#F0B857] font-semibold'
                      : 'bg-[#0C0A08] border-[#FAF0E0]/10 text-[#CBBBA8]'
                  }`}
                >
                  {lang === 'zh' ? '明晚' : 'Tomorrow'}
                </button>
                <input
                  type="date"
                  min={todayStr}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  aria-label="Booking date"
                  className="w-[126px] px-2.5 py-2 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0] focus:border-[#F0B857] focus:outline-none"
                />
              </div>

              {/* Tactile Party Stepper */}
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/12">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLargeGroup(false);
                      setPartyCount((c) => Math.max(1, c - 1));
                    }}
                    className="w-8 h-8 rounded-lg bg-[#1A1510] hover:bg-[#F0B857] hover:text-[#070605] flex items-center justify-center text-[#FAF6F0] transition-colors cursor-pointer"
                    aria-label="Decrease guests"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-16 text-center font-mono text-sm font-semibold text-[#FAF6F0]">
                    {isLargeGroup ? '12+' : partyCount} {lang === 'zh' ? '位' : 'pax'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsLargeGroup(false);
                      setPartyCount((c) => Math.min(12, c + 1));
                    }}
                    className="w-8 h-8 rounded-lg bg-[#1A1510] hover:bg-[#F0B857] hover:text-[#070605] flex items-center justify-center text-[#FAF6F0] transition-colors cursor-pointer"
                    aria-label="Increase guests"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLargeGroup((prev) => !prev)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                    isLargeGroup
                      ? 'btn-gold'
                      : 'bg-[#1A1510] text-[#CBBBA8] hover:text-[#FAF6F0]'
                  }`}
                >
                  12+ {lang === 'zh' ? '包场' : 'VIP'}
                </button>
              </div>
            </div>

            {/* Arrival Time Pills */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {TIME_SLOTS.map((slot) => {
                const active = bookingTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setBookingTime(slot)}
                    className={`py-2 rounded-xl font-mono text-xs transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#F0B857]/20 border-[#F0B857] text-[#F0B857] font-semibold'
                        : 'bg-[#0C0A08] border-[#FAF0E0]/10 text-[#CBBBA8] hover:border-[#F0B857]/40'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            {/* Attached Beer Tab or Quick-Add Chips */}
            <div>
              {tableTab.length > 0 ? (
                <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#0C0A08] border border-[#F0B857]/35">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {tableTab.map((item) => (
                      <span
                        key={item.key}
                        className="px-2.5 py-1 rounded-lg bg-[#F0B857]/15 text-[#F0B857] text-xs font-mono"
                      >
                        {item.brand} {lang === 'zh' ? item.tierLabelZh : item.tierLabelEn} ×
                        {item.qty}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[#FAF6F0]">
                      RM{tabTotalRM}
                    </span>
                    <button
                      type="button"
                      onClick={clearTab}
                      className="p-1 text-[#8A7B6C] hover:text-[#E57358] cursor-pointer"
                      aria-label="Clear drinks"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {data.drinks
                    .filter((d) => !d.soldOut)
                    .slice(0, 4)
                    .map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => addToTab(d, 'bucket2')}
                        className="px-3 py-1.5 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/10 text-xs text-[#CBBBA8] hover:border-[#F0B857] hover:text-[#F0B857] transition-colors cursor-pointer"
                      >
                        + {d.brand} 2{lang === 'zh' ? '桶' : 'B'} ({d.bucket2})
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* Guest Name / Phone / Optional Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={lang === 'zh' ? '您的称呼 *' : 'Your Name *'}
                className="w-full px-4 py-3 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/12 text-sm text-[#FAF6F0] placeholder-[#6E6053] focus:border-[#F0B857] focus:outline-none"
              />
              <input
                type="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder={lang === 'zh' ? '电话号码 *' : 'Phone Number *'}
                className="w-full px-4 py-3 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/12 text-sm font-mono text-[#FAF6F0] placeholder-[#6E6053] focus:border-[#F0B857] focus:outline-none"
              />
              <input
                type="text"
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder={
                  lang === 'zh'
                    ? '备注（如：3位PR、红白派对、桌球台旁）'
                    : 'Note (e.g. 3 PR hostesses, Christmas buffet, near snooker)'
                }
                className="sm:col-span-2 w-full px-4 py-3 rounded-xl bg-[#0C0A08] border border-[#FAF0E0]/12 text-sm text-[#FAF6F0] placeholder-[#6E6053] focus:border-[#F0B857] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl btn-gold text-sm font-semibold flex items-center justify-between cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                {lang === 'zh' ? 'WhatsApp 发送订台' : 'Send via WhatsApp'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* RIGHT 5 COLS: Live WhatsApp Bubble Preview */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 bg-[#0B0907]/70 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                  <span className="text-xs font-semibold text-[#FAF6F0]">
                    WhatsApp Live
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6F0]/[0.06] hover:bg-[#FAF6F0]/12 text-xs text-[#CBBBA8] hover:text-[#FAF6F0] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#6CD17D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制' : 'Copy'}</span>
                </button>
              </div>

              {/* WhatsApp-style Message Bubble */}
              <div className="p-4 sm:p-5 rounded-2xl rounded-tr-sm bg-[#132C22]/85 border border-[#25D366]/25 shadow-lg">
                <pre className="text-xs sm:text-[13px] font-sans text-[#EAF7F0] whitespace-pre-wrap leading-relaxed">
                  {formattedMessage}
                </pre>
                <div className="mt-2 text-right text-[10px] font-mono text-[#7DD3A8]/70">
                  {bookingTime} ✓✓
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#FAF0E0]/[0.08] text-xs text-[#8A7B6C]">
              <span>{lang === 'zh' ? '免在线定金' : 'No prepayment'}</span>
              <span className="font-mono text-[#F0B857]">{data.venue.hoursDisplay}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
