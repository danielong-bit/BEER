import React, { useState, useEffect, useCallback } from 'react';
import {
  useSiteData,
  BeerStyle,
  SiteAssets,
  DEFAULT_HERO_FRAMING,
} from '../context/SiteDataContext';
import {
  ResilientImage,
  compressImageFileToDataUrl,
} from './ResilientImage';
import {
  X,
  Lock,
  Plus,
  Trash2,
  Upload,
  RotateCcw,
  Download,
  Beer,
  Sparkles,
  Image as ImageIcon,
  Check,
  MessageSquareQuote,
  Settings,
  ArrowUp,
  ArrowDown,
  Flame,
  Ban,
  KeyRound,
  Delete,
  Radio,
  Calendar,
  Eye,
  EyeOff,
  Move,
  ZoomIn,
} from 'lucide-react';

type AdminTab = 'events' | 'drinks' | 'experiences' | 'media' | 'reviews' | 'settings';

export const AdminDashboard: React.FC = () => {
  const {
    data,
    lang,
    isAdminOpen,
    setIsAdminOpen,
    isAdminUnlocked,
    adminPinLength,
    unlockAdmin,
    lockAdmin,
    changePasscode,
    addEvent,
    updateEvent,
    deleteEvent,
    updateDrink,
    addDrink,
    deleteDrink,
    reorderDrink,
    updateExperience,
    updateGalleryItem,
    addGalleryItem,
    deleteGalleryItem,
    updateTestimonial,
    addTestimonial,
    deleteTestimonial,
    updateAsset,
    updateHeroFraming,
    updatePromoBanner,
    updateVenueSettings,
    importCMSData,
    resetToDefaults,
    showToast,
  } = useSiteData();

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('media');
  const [confirmReset, setConfirmReset] = useState(false);

  // Add event form
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [evtTitleZh, setEvtTitleZh] = useState('');
  const [evtTitleEn, setEvtTitleEn] = useState('');
  const [evtDateIso, setEvtDateIso] = useState('2027-01-29');
  const [evtTimeZh, setEvtTimeZh] = useState('下午 3:30 起');
  const [evtHighlightZh, setEvtHighlightZh] = useState('自助餐 · 冰啤畅饮');
  const [evtDressZh, setEvtDressZh] = useState('自由装著');
  const [evtPoster, setEvtPoster] = useState('https://lh3.googleusercontent.com/d/1V4BEY-M2CcHFeeWDoVJ-457z1nexoF36');

  // Add drink form
  const [showAddDrink, setShowAddDrink] = useState(false);
  const [newBrand, setNewBrand] = useState('');
  const [newStyle, setNewStyle] = useState<BeerStyle>('lager');
  const [newAbv, setNewAbv] = useState('5.0%');
  const [newBucket1, setNewBucket1] = useState('RM118');
  const [newBucket2, setNewBucket2] = useState('RM228');
  const [newCarton, setNewCarton] = useState('RM430');
  const [newTaglineZh, setNewTaglineZh] = useState('精选生啤 · 冰爽顺滑');
  const [newTaglineEn, setNewTaglineEn] = useState('Premium Draft · Crisp');

  // Add review form
  const [showAddReview, setShowAddReview] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState<
    'vip-pr' | 'beer' | 'karaoke' | 'snooker' | 'party'
  >('vip-pr');
  const [newQuoteZh, setNewQuoteZh] = useState('');
  const [newQuoteEn, setNewQuoteEn] = useState('');
  const [newTagZh, setNewTagZh] = useState('现场超赞');

  // Change PIN form
  const [curPin, setCurPin] = useState('');
  const [nextPin, setNextPin] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<string | null>(null);

  const attemptUnlock = useCallback(
    (code: string) => {
      const ok = unlockAdmin(code);
      if (!ok) {
        setPinError(true);
        window.setTimeout(() => {
          setPinInput('');
          setPinError(false);
        }, 420);
      } else {
        setPinError(false);
        setPinInput('');
      }
    },
    [unlockAdmin]
  );

  useEffect(() => {
    if (!isAdminOpen || isAdminUnlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAdminOpen(false);
      } else if (/^\d$/.test(e.key)) {
        setPinInput((prev) => {
          const next = (prev + e.key).slice(0, 8);
          if (next.length === adminPinLength) {
            window.setTimeout(() => attemptUnlock(next), 60);
          }
          return next;
        });
      } else if (e.key === 'Backspace') {
        setPinInput((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter' && pinInput.length >= 4) {
        attemptUnlock(pinInput);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdminOpen, isAdminUnlocked, pinInput, adminPinLength, attemptUnlock, setIsAdminOpen]);

  useEffect(() => {
    if (!isAdminOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isAdminOpen]);

  if (!isAdminOpen) return null;

  const handlePinPadPress = (digit: string) => {
    if (pinInput.length >= 8) return;
    const next = pinInput + digit;
    setPinInput(next);
    if (next.length === adminPinLength) {
      window.setTimeout(() => attemptUnlock(next), 60);
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitleZh.trim()) return;
    addEvent({
      active: true,
      badgeZh: evtDateIso.slice(5).replace('-', '/') + ' 限定派对',
      badgeEn: evtDateIso.slice(5) + ' PARTY',
      titleZh: evtTitleZh.trim(),
      titleEn: evtTitleEn.trim() || evtTitleZh.trim(),
      dateIso: evtDateIso,
      dateDisplayZh: evtDateIso,
      dateDisplayEn: evtDateIso,
      timeZh: evtTimeZh.trim() || '下午 3:30 起',
      timeEn: evtTimeZh.trim() || 'From 3:30 PM',
      highlightZh: evtHighlightZh.trim() || '自助餐派对',
      highlightEn: evtHighlightZh.trim() || 'Buffet Party',
      dressCodeZh: evtDressZh.trim() || '自由',
      dressCodeEn: evtDressZh.trim() || 'Free',
      poster: evtPoster,
      accentColor: '#F0B857',
    });
    setEvtTitleZh('');
    setEvtTitleEn('');
    setShowAddEvent(false);
  };

  const handleCreateDrink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand.trim()) return;
    addDrink({
      brand: newBrand.trim(),
      style: newStyle,
      abv: newAbv.trim() || '5.0%',
      temp: newStyle === 'stout' ? '4°C' : '2°C',
      bucket1: newBucket1.trim() || 'RM108',
      bucket2: newBucket2.trim() || 'RM210',
      carton: newCarton.trim() ? newCarton.trim() : null,
      image: newStyle === 'stout' ? 'https://lh3.googleusercontent.com/d/1lZiHf--B1_yil2TFh0I2zo5j2nojTgag' : 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq',
      liquidColor: newStyle === 'stout' ? '#1B110C' : '#E5AC53',
      foamColor: newStyle === 'stout' ? '#E8D5B7' : '#FAF3E6',
      taglineZh: newTaglineZh,
      taglineEn: newTaglineEn,
      noteZh: '店长精选',
      noteEn: 'House selection',
      featured: false,
      soldOut: false,
    });
    setNewBrand('');
    setShowAddDrink(false);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFileToDataUrl(file);
      onResult(compressed);
    } catch {
      showToast(lang === 'zh' ? '图片读取失败' : 'Image upload failed');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wonderful9-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'zh' ? '已导出 JSON 备份' : 'JSON backup exported');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importCMSData(String(reader.result ?? ''));
      if (!ok) {
        showToast(lang === 'zh' ? 'JSON 格式无效' : 'Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handlePinChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = changePasscode(curPin, nextPin);
    if (ok) {
      setCurPin('');
      setNextPin('');
      setPinChangeMsg(lang === 'zh' ? '密码已更新' : 'Passcode updated');
    } else {
      setPinChangeMsg(
        lang === 'zh' ? '原密码错误或新密码非 4-8 位数字' : 'Invalid current or new PIN (4-8 digits)'
      );
    }
  };

  const framing = data.heroFraming || DEFAULT_HERO_FRAMING;

  const navTabs: { id: AdminTab; zh: string; en: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'media', zh: '封面与相册', en: 'Hero & Media', icon: <ImageIcon className="w-4 h-4" />, count: data.gallery.length },
    { id: 'events', zh: '派对活动', en: 'Events', icon: <Calendar className="w-4 h-4" />, count: (data.events || []).length },
    { id: 'drinks', zh: '酒水菜单', en: 'Drinks', icon: <Beer className="w-4 h-4" />, count: data.drinks.length },
    { id: 'experiences', zh: '空间体验', en: 'Zones', icon: <Sparkles className="w-4 h-4" />, count: data.experiences.length },
    { id: 'reviews', zh: '顾客好评', en: 'Reviews', icon: <MessageSquareQuote className="w-4 h-4" />, count: data.testimonials.length },
    { id: 'settings', zh: '门店设定', en: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/82 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Wonderful 9 Admin Studio"
    >
      {/* LOCK SCREEN */}
      {!isAdminUnlocked ? (
        <div
          className={`w-full max-w-[360px] glass-panel rounded-[32px] p-7 text-[#FAF6F0] ${
            pinError ? 'animate-pin-shake border-[#E57358]/60' : ''
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F0B857]">
              <Lock className="w-4 h-4" />
              <span>ADMIN STUDIO</span>
            </div>
            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              className="p-1.5 rounded-full hover:bg-[#FAF6F0]/10 text-[#8A7B6C] hover:text-[#FAF6F0] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3.5 my-6">
            {Array.from({ length: adminPinLength }, (_, idx) => idx).map((idx) => (
              <span
                key={idx}
                className={`w-3.5 h-3.5 rounded-full transition-all duration-150 ${
                  pinInput.length > idx
                    ? pinError
                      ? 'bg-[#E57358] scale-110'
                      : 'bg-[#F0B857] scale-110 shadow-[0_0_14px_rgba(240,184,87,0.7)]'
                    : 'bg-[#FAF6F0]/15'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handlePinPadPress(n)}
                className="h-14 rounded-2xl bg-[#FAF6F0]/[0.06] hover:bg-[#FAF6F0]/[0.13] active:scale-95 font-mono text-xl font-semibold text-[#FAF6F0] transition-all cursor-pointer"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPinInput('')}
              className="h-14 rounded-2xl text-xs text-[#8A7B6C] hover:text-[#FAF6F0] cursor-pointer"
            >
              CLR
            </button>
            <button
              type="button"
              onClick={() => handlePinPadPress('0')}
              className="h-14 rounded-2xl bg-[#FAF6F0]/[0.06] hover:bg-[#FAF6F0]/[0.13] active:scale-95 font-mono text-xl font-semibold text-[#FAF6F0] transition-all cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => setPinInput((p) => p.slice(0, -1))}
              className="h-14 rounded-2xl flex items-center justify-center text-[#8A7B6C] hover:text-[#FAF6F0] cursor-pointer"
              aria-label="Backspace"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        /* UNLOCKED BOSS CONTROL CENTER */
        <div className="w-full max-w-[1240px] h-[90vh] bg-[#0D0A08] rounded-[28px] border border-[#FAF0E0]/14 text-[#FAF6F0] flex flex-col shadow-2xl overflow-hidden">
          {/* Top Control Bar */}
          <div className="px-5 py-3.5 bg-[#14100C] border-b border-[#FAF0E0]/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-semibold text-[#FAF6F0]">
                Wonderful 9 Studio
              </span>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#090705] border border-[#FAF0E0]/10 text-[11px]">
                <Radio className="w-3 h-3 text-[#6CD17D] ml-1.5" />
                {(['auto', 'open', 'closed'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateVenueSettings({ statusOverride: mode })}
                    className={`px-2 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                      data.venue.statusOverride === mode
                        ? 'btn-gold font-semibold'
                        : 'text-[#8A7B6C] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {mode === 'auto'
                      ? lang === 'zh'
                        ? '自动'
                        : 'Auto'
                      : mode === 'open'
                      ? lang === 'zh'
                        ? '营业中'
                        : 'Open'
                      : lang === 'zh'
                      ? '休息'
                      : 'Closed'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F0]/[0.06] hover:bg-[#FAF6F0]/12 text-xs text-[#CBBBA8] hover:text-[#FAF6F0] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === 'zh' ? '导出' : 'Export'}</span>
              </button>

              <button
                type="button"
                onClick={lockAdmin}
                className="px-3 py-1.5 rounded-xl text-xs text-[#8A7B6C] hover:text-[#FAF6F0] cursor-pointer"
              >
                {lang === 'zh' ? '锁定' : 'Lock'}
              </button>

              <button
                type="button"
                onClick={() => setIsAdminOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{lang === 'zh' ? '完成' : 'Done'}</span>
              </button>
            </div>
          </div>

          {/* Body: Sidebar + Viewport */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            <aside className="w-full md:w-56 bg-[#110D0A] border-b md:border-b-0 md:border-r border-[#FAF0E0]/[0.08] p-3 flex md:flex-col gap-1.5 shrink-0 overflow-x-auto no-scrollbar">
              {navTabs.map((t) => {
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'btn-gold font-semibold'
                        : 'text-[#CBBBA8] hover:bg-[#FAF6F0]/[0.05] hover:text-[#FAF6F0]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {t.icon}
                      <span>{lang === 'zh' ? t.zh : t.en}</span>
                    </span>
                    {t.count !== undefined && (
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                          active ? 'bg-black/20 text-[#090705]' : 'bg-[#FAF6F0]/[0.07] text-[#8A7B6C]'
                        }`}
                      >
                        {t.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </aside>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* TAB: HERO FRAMING & MEDIA */}
              {activeTab === 'media' && (
                <div className="space-y-7">
                  {/* HERO PHOTO FRAMING STUDIO (X / Y / ZOOM) */}
                  <div className="p-5 rounded-2xl bg-[#15110D] border border-[#F0B857]/35 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Move className="w-4 h-4 text-[#F0B857]" />
                        <h3 className="font-display text-lg font-semibold text-[#FAF6F0]">
                          {lang === 'zh' ? '首屏封面构图调节（上下左右 / 缩放）' : 'Hero Photo Framing'}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateHeroFraming({ x: 56, y: 22, scale: 1.04 })}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF6F0]/[0.07] hover:bg-[#F0B857]/20 text-[11px] text-[#E5D5C0] cursor-pointer"
                        >
                          {lang === 'zh' ? '招牌置顶' : 'Signboard'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateHeroFraming({ x: 64, y: 20, scale: 1.35 })}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF6F0]/[0.07] hover:bg-[#F0B857]/20 text-[11px] text-[#E5D5C0] cursor-pointer"
                        >
                          {lang === 'zh' ? '放大招牌' : 'Zoom Sign'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateHeroFraming({ x: 50, y: 50, scale: 1.0 })}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF6F0]/[0.07] hover:bg-[#F0B857]/20 text-[11px] text-[#E5D5C0] cursor-pointer"
                        >
                          {lang === 'zh' ? '置中' : 'Center'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateHeroFraming(DEFAULT_HERO_FRAMING)}
                          className="p-1.5 rounded-lg bg-[#FAF6F0]/[0.07] hover:text-[#F0B857] text-[#8A7B6C] cursor-pointer"
                          title={lang === 'zh' ? '恢复默认' : 'Reset'}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                      {/* Live Simulated Hero Preview */}
                      <div className="lg:col-span-7 relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#070605] border border-[#FAF0E0]/15">
                        <ResilientImage
                          src={data.assets.heroMain}
                          alt="Hero Preview"
                          className="w-full h-full object-cover transition-transform duration-150"
                          style={{
                            objectPosition: `${framing.x}% ${framing.y}%`,
                            transform: `scale(${framing.scale})`,
                            transformOrigin: `${framing.x}% ${framing.y}%`,
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-[#070605]/40 to-[#070605]/15 pointer-events-none" />
                        {/* Simulated Navbar Bar */}
                        <div className="absolute top-2.5 inset-x-3 h-5 rounded-lg bg-black/55 backdrop-blur-md border border-white/10 pointer-events-none flex items-center px-2">
                          <span className="w-8 h-1.5 rounded-full bg-[#F0B857]/70" />
                        </div>
                        {/* Simulated Hero Headline */}
                        <div className="absolute bottom-3 left-3.5 pointer-events-none">
                          <div className="text-[11px] font-display font-semibold text-white">
                            今晚不赶时间
                          </div>
                          <div className="text-[10px] font-semibold text-[#F0B857]">
                            冰啤 · PR · 唱 K · 桌球
                          </div>
                        </div>
                      </div>

                      {/* Tactile Sliders: X / Y / Scale */}
                      <div className="lg:col-span-5 space-y-4">
                        <label className="block space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#CBBBA8]">
                              {lang === 'zh' ? '左右移动 (X)' : 'Horizontal (X)'}
                            </span>
                            <span className="font-mono text-[#F0B857]">{framing.x}%</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={framing.x}
                            onChange={(e) => updateHeroFraming({ x: Number(e.target.value) })}
                            className="w-full accent-[#F0B857] cursor-pointer"
                          />
                        </label>

                        <label className="block space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#CBBBA8]">
                              {lang === 'zh' ? '上下移动 (Y)' : 'Vertical (Y)'}
                            </span>
                            <span className="font-mono text-[#F0B857]">{framing.y}%</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={framing.y}
                            onChange={(e) => updateHeroFraming({ y: Number(e.target.value) })}
                            className="w-full accent-[#F0B857] cursor-pointer"
                          />
                        </label>

                        <label className="block space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1 text-[#CBBBA8]">
                              <ZoomIn className="w-3.5 h-3.5 text-[#F0B857]" />
                              {lang === 'zh' ? '放大 / 缩小' : 'Zoom'}
                            </span>
                            <span className="font-mono text-[#F0B857]">
                              {Math.round(framing.scale * 100)}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min={100}
                            max={200}
                            value={Math.round(framing.scale * 100)}
                            onChange={(e) =>
                              updateHeroFraming({ scale: Number(e.target.value) / 100 })
                            }
                            className="w-full accent-[#F0B857] cursor-pointer"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Primary Assets */}
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-3">
                      {lang === 'zh' ? '主视觉图片' : 'Primary Assets'}
                    </h3>
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
                      {(
                        [
                          { key: 'logo', zh: 'Logo', en: 'Logo' },
                          { key: 'heroMain', zh: '首屏主图', en: 'Hero Main' },
                          { key: 'heroInset', zh: '首屏副图', en: 'Hero Inset' },
                          { key: 'groupBuffet', zh: '包场配图', en: 'Buffet' },
                          { key: 'visitStorefront', zh: '门店实景', en: 'Storefront' },
                        ] as { key: keyof SiteAssets; zh: string; en: string }[]
                      ).map((slot) => (
                        <div
                          key={slot.key}
                          className="p-3 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-2.5"
                        >
                          <div className="text-[11px] font-semibold text-[#F0B857]">
                            {lang === 'zh' ? slot.zh : slot.en}
                          </div>
                          <div className="aspect-[4/3] rounded-xl bg-[#090705] overflow-hidden border border-[#FAF0E0]/10">
                            <ResilientImage
                              src={data.assets[slot.key]}
                              alt={slot.en}
                              className={`w-full h-full ${
                                slot.key === 'logo' ? 'object-contain p-2' : 'object-cover'
                              }`}
                            />
                          </div>
                          <label className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 btn-gold rounded-xl text-[11px] font-semibold cursor-pointer">
                            <Upload className="w-3 h-3" />
                            <span>{lang === 'zh' ? '上传' : 'Upload'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (url) => updateAsset(slot.key, url))
                              }
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Venue Gallery */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display text-xl font-semibold">
                        {lang === 'zh' ? '店内相册' : 'Venue Gallery'}
                      </h3>
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer">
                        <Plus className="w-4 h-4" />
                        <span>{lang === 'zh' ? '新增照片' : 'Add Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) =>
                              addGalleryItem({
                                image: url,
                                titleZh: '店内实景',
                                titleEn: 'Inside Wonderful 9',
                                captionZh: 'Metro Prima · Kepong',
                                captionEn: 'Metro Prima · Kepong',
                                span: 'standard',
                              })
                            )
                          }
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {data.gallery.map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-2.5"
                        >
                          <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#090705]">
                            <ResilientImage
                              src={item.image}
                              alt={item.titleZh}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => deleteGalleryItem(item.id)}
                              className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/75 text-[#E57358] hover:bg-[#E57358] hover:text-white transition-colors cursor-pointer"
                              aria-label="Delete photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={item.titleZh}
                              onChange={(e) =>
                                updateGalleryItem(item.id, { titleZh: e.target.value })
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="text"
                              value={item.titleEn}
                              onChange={(e) =>
                                updateGalleryItem(item.id, { titleEn: e.target.value })
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: EVENTS MANAGER */}
              {activeTab === 'events' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">
                      {lang === 'zh' ? '派对活动管理' : 'Special Events'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddEvent((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'zh' ? '新增活动' : 'Add Event'}</span>
                    </button>
                  </div>

                  {showAddEvent && (
                    <form
                      onSubmit={handleCreateEvent}
                      className="p-4 rounded-2xl bg-[#16110D] border border-[#F0B857]/40 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          required
                          value={evtTitleZh}
                          onChange={(e) => setEvtTitleZh(e.target.value)}
                          placeholder="活动中文标题 *"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <input
                          type="text"
                          value={evtTitleEn}
                          onChange={(e) => setEvtTitleEn(e.target.value)}
                          placeholder="English Title"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <input
                          type="date"
                          value={evtDateIso}
                          onChange={(e) => setEvtDateIso(e.target.value)}
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs font-mono text-[#F0B857]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          value={evtTimeZh}
                          onChange={(e) => setEvtTimeZh(e.target.value)}
                          placeholder="开始时间"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <input
                          type="text"
                          value={evtHighlightZh}
                          onChange={(e) => setEvtHighlightZh(e.target.value)}
                          placeholder="活动亮点"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <input
                          type="text"
                          value={evtDressZh}
                          onChange={(e) => setEvtDressZh(e.target.value)}
                          placeholder="Dress Code"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F0]/[0.07] hover:bg-[#FAF6F0]/14 text-xs cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#F0B857]" />
                          <span>{lang === 'zh' ? '上传海报' : 'Upload Poster'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e, (url) => setEvtPoster(url))}
                          />
                        </label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setShowAddEvent(false)}
                            className="px-3 py-1.5 text-xs text-[#8A7B6C] cursor-pointer"
                          >
                            {lang === 'zh' ? '取消' : 'Cancel'}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-1.5 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                          >
                            {lang === 'zh' ? '发布活动' : 'Publish'}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  <div className="space-y-4">
                    {(data.events || []).map((evt) => (
                      <div
                        key={evt.id}
                        className="p-4 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] grid grid-cols-1 lg:grid-cols-12 gap-4"
                      >
                        <div className="lg:col-span-3 space-y-2">
                          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#090705] border border-[#FAF0E0]/10">
                            <ResilientImage
                              src={evt.poster}
                              alt={evt.titleZh}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{lang === 'zh' ? '更换海报' : 'Change Poster'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (url) => updateEvent(evt.id, { poster: url }))
                              }
                            />
                          </label>
                        </div>

                        <div className="lg:col-span-9 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <input
                                type="color"
                                value={evt.accentColor}
                                onChange={(e) =>
                                  updateEvent(evt.id, { accentColor: e.target.value })
                                }
                                className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => updateEvent(evt.id, { active: !evt.active })}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                                  evt.active
                                    ? 'bg-[#6CD17D]/15 border-[#6CD17D]/40 text-[#6CD17D]'
                                    : 'bg-[#FAF6F0]/[0.05] border-[#FAF0E0]/10 text-[#8A7B6C]'
                                }`}
                              >
                                {evt.active ? (
                                  <Eye className="w-3.5 h-3.5" />
                                ) : (
                                  <EyeOff className="w-3.5 h-3.5" />
                                )}
                                <span>{evt.active ? (lang === 'zh' ? '显示中' : 'Live') : (lang === 'zh' ? '已隐藏' : 'Hidden')}</span>
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => deleteEvent(evt.id)}
                              className="p-1.5 rounded-lg text-[#8A7B6C] hover:text-[#E57358] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              value={evt.titleZh}
                              onChange={(e) => updateEvent(evt.id, { titleZh: e.target.value })}
                              placeholder="中文标题"
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="text"
                              value={evt.titleEn}
                              onChange={(e) => updateEvent(evt.id, { titleEn: e.target.value })}
                              placeholder="English Title"
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="date"
                              value={evt.dateIso}
                              onChange={(e) => {
                                const iso = e.target.value;
                                updateEvent(evt.id, {
                                  dateIso: iso,
                                  dateDisplayZh: iso,
                                  dateDisplayEn: iso,
                                });
                              }}
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#F0B857]"
                            />
                            <input
                              type="text"
                              value={evt.timeZh}
                              onChange={(e) => updateEvent(evt.id, { timeZh: e.target.value })}
                              placeholder="时间"
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="text"
                              value={evt.highlightZh}
                              onChange={(e) =>
                                updateEvent(evt.id, { highlightZh: e.target.value })
                              }
                              placeholder="美食 / 活动亮点"
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="text"
                              value={evt.dressCodeZh}
                              onChange={(e) =>
                                updateEvent(evt.id, { dressCodeZh: e.target.value })
                              }
                              placeholder="Dress Code"
                              className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: DRINKS */}
              {activeTab === 'drinks' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">
                      {lang === 'zh' ? '酒水菜单' : 'Beer Menu'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddDrink((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'zh' ? '新增品牌' : 'Add Brand'}</span>
                    </button>
                  </div>

                  {showAddDrink && (
                    <form
                      onSubmit={handleCreateDrink}
                      className="p-4 rounded-2xl bg-[#16110D] border border-[#F0B857]/40 space-y-3"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                        <input
                          type="text"
                          required
                          value={newBrand}
                          onChange={(e) => setNewBrand(e.target.value)}
                          placeholder="Kronenbourg 1664"
                          className="col-span-2 px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <select
                          value={newStyle}
                          onChange={(e) => setNewStyle(e.target.value as BeerStyle)}
                          className="px-2.5 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        >
                          <option value="lager">Lager</option>
                          <option value="stout">Stout</option>
                          <option value="wheat">Wheat</option>
                        </select>
                        <input
                          type="text"
                          value={newBucket1}
                          onChange={(e) => setNewBucket1(e.target.value)}
                          placeholder="1桶"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs font-mono text-[#F0B857]"
                        />
                        <input
                          type="text"
                          value={newBucket2}
                          onChange={(e) => setNewBucket2(e.target.value)}
                          placeholder="2桶"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs font-mono text-[#F0B857]"
                        />
                        <input
                          type="text"
                          value={newCarton}
                          onChange={(e) => setNewCarton(e.target.value)}
                          placeholder="1箱 (可选)"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs font-mono text-[#F0B857]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          value={newAbv}
                          onChange={(e) => setNewAbv(e.target.value)}
                          placeholder="ABV 5.0%"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs font-mono text-[#FAF6F0]"
                        />
                        <input
                          type="text"
                          value={newTaglineZh}
                          onChange={(e) => setNewTaglineZh(e.target.value)}
                          placeholder="中文短标签"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <input
                          type="text"
                          value={newTaglineEn}
                          onChange={(e) => setNewTaglineEn(e.target.value)}
                          placeholder="English tagline"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddDrink(false)}
                          className="px-3 py-1.5 text-xs text-[#8A7B6C] cursor-pointer"
                        >
                          {lang === 'zh' ? '取消' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          {lang === 'zh' ? '保存' : 'Save'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {data.drinks.map((drink, idx) => (
                      <div
                        key={drink.id}
                        className="p-4 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-3"
                      >
                        <div className="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-center">
                          <div className="col-span-2 sm:col-span-4 flex items-center gap-2.5">
                            <label
                              className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#090705] border border-[#FAF0E0]/15 shrink-0 cursor-pointer group"
                              title={lang === 'zh' ? '更换啤酒照片' : 'Upload beer photo'}
                            >
                              <ResilientImage
                                src={drink.image || 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq'}
                                alt={drink.brand}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <Upload className="w-3.5 h-3.5 text-[#F0B857]" />
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, (url) =>
                                    updateDrink(drink.id, { image: url })
                                  )
                                }
                              />
                            </label>
                            <input
                              type="text"
                              value={drink.brand}
                              onChange={(e) =>
                                updateDrink(drink.id, { brand: e.target.value })
                              }
                              className="w-full px-3 py-1.5 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-semibold text-[#FAF6F0]"
                            />
                          </div>

                          <input
                            type="text"
                            value={drink.bucket1}
                            onChange={(e) =>
                              updateDrink(drink.id, { bucket1: e.target.value })
                            }
                            aria-label="1 Bucket price"
                            className="sm:col-span-2 px-3 py-1.5 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#F0B857]"
                          />
                          <input
                            type="text"
                            value={drink.bucket2}
                            onChange={(e) =>
                              updateDrink(drink.id, { bucket2: e.target.value })
                            }
                            aria-label="2 Buckets price"
                            className="sm:col-span-2 px-3 py-1.5 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#F0B857]"
                          />
                          <input
                            type="text"
                            value={drink.carton ?? ''}
                            placeholder="—"
                            onChange={(e) =>
                              updateDrink(drink.id, {
                                carton: e.target.value.trim() ? e.target.value : null,
                              })
                            }
                            aria-label="1 Carton price"
                            className="sm:col-span-1 px-2.5 py-1.5 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#F0B857]"
                          />

                          <div className="col-span-2 sm:col-span-3 flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateDrink(drink.id, { featured: !drink.featured })
                              }
                              title="HOT"
                              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                                drink.featured
                                  ? 'bg-[#F0B857]/20 border-[#F0B857] text-[#F0B857]'
                                  : 'border-[#FAF0E0]/10 text-[#8A7B6C]'
                              }`}
                            >
                              <Flame className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateDrink(drink.id, { soldOut: !drink.soldOut })
                              }
                              title={lang === 'zh' ? '售罄开关' : 'Sold Out Toggle'}
                              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                                drink.soldOut
                                  ? 'bg-[#E57358]/20 border-[#E57358] text-[#E57358]'
                                  : 'border-[#FAF0E0]/10 text-[#8A7B6C]'
                              }`}
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => reorderDrink(drink.id, 'up')}
                              className="p-1.5 rounded-lg text-[#8A7B6C] hover:text-[#FAF6F0] disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === data.drinks.length - 1}
                              onClick={() => reorderDrink(drink.id, 'down')}
                              className="p-1.5 rounded-lg text-[#8A7B6C] hover:text-[#FAF6F0] disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteDrink(drink.id)}
                              className="p-1.5 rounded-lg text-[#8A7B6C] hover:text-[#E57358] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: EXPERIENCES */}
              {activeTab === 'experiences' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold">
                    {lang === 'zh' ? '四大体验卡片' : 'Nightlife Zones'}
                  </h3>

                  {data.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-4 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] grid grid-cols-1 lg:grid-cols-12 gap-4"
                    >
                      <div className="lg:col-span-4 space-y-2">
                        <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#090705] border border-[#FAF0E0]/10">
                          <ResilientImage
                            src={exp.image}
                            alt={exp.titleZh}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex gap-2">
                          <label className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{lang === 'zh' ? '换图' : 'Upload'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (url) =>
                                  updateExperience(exp.id, { image: url })
                                )
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={exp.image.startsWith('data:') ? '' : exp.image}
                            placeholder="URL"
                            onChange={(e) =>
                              updateExperience(exp.id, { image: e.target.value })
                            }
                            className="flex-1 px-2.5 py-1.5 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-[11px] font-mono text-[#CBBBA8]"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-8 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={exp.titleZh}
                            onChange={(e) =>
                              updateExperience(exp.id, { titleZh: e.target.value })
                            }
                            placeholder="中文标题"
                            className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                          />
                          <input
                            type="text"
                            value={exp.titleEn}
                            onChange={(e) =>
                              updateExperience(exp.id, { titleEn: e.target.value })
                            }
                            placeholder="English Title"
                            className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={exp.highlightsZh.join(', ')}
                            onChange={(e) =>
                              updateExperience(exp.id, {
                                highlightsZh: e.target.value
                                  .split(/[,，]/)
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            placeholder="中文标签 (逗号分隔)"
                            className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#CBBBA8]"
                          />
                          <input
                            type="text"
                            value={exp.highlightsEn.join(', ')}
                            onChange={(e) =>
                              updateExperience(exp.id, {
                                highlightsEn: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            placeholder="English tags (comma separated)"
                            className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#CBBBA8]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: REVIEWS */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">
                      {lang === 'zh' ? '顾客好评' : 'Customer Reviews'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddReview((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'zh' ? '新增好评' : 'Add Review'}</span>
                    </button>
                  </div>

                  {showAddReview && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newAuthor.trim() || !newQuoteZh.trim()) return;
                        addTestimonial({
                          author: newAuthor.trim(),
                          roleZh: '熟客',
                          roleEn: 'Regular',
                          category: newCategory,
                          rating: 5,
                          dateZh: '刚刚',
                          dateEn: 'Just now',
                          quoteZh: newQuoteZh.trim(),
                          quoteEn: newQuoteEn.trim() || newQuoteZh.trim(),
                          verified: true,
                          highlightTagZh: newTagZh.trim(),
                          highlightTagEn: newTagZh.trim() || 'Great Vibe',
                        });
                        setNewAuthor('');
                        setNewQuoteZh('');
                        setNewQuoteEn('');
                        setShowAddReview(false);
                      }}
                      className="p-4 rounded-2xl bg-[#16110D] border border-[#F0B857]/40 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          required
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          placeholder={lang === 'zh' ? '顾客昵称' : 'Author'}
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <select
                          value={newCategory}
                          onChange={(e) =>
                            setNewCategory(
                              e.target.value as 'vip-pr' | 'beer' | 'karaoke' | 'snooker' | 'party'
                            )
                          }
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        >
                          <option value="vip-pr">VIP PR</option>
                          <option value="beer">Beer</option>
                          <option value="karaoke">Karaoke</option>
                          <option value="snooker">Snooker</option>
                          <option value="party">Party</option>
                        </select>
                        <input
                          type="text"
                          value={newTagZh}
                          onChange={(e) => setNewTagZh(e.target.value)}
                          placeholder="标签"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <textarea
                          rows={2}
                          required
                          value={newQuoteZh}
                          onChange={(e) => setNewQuoteZh(e.target.value)}
                          placeholder="中文评价 *"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                        <textarea
                          rows={2}
                          value={newQuoteEn}
                          onChange={(e) => setNewQuoteEn(e.target.value)}
                          placeholder="English quote"
                          className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/15 text-xs text-[#FAF6F0]"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddReview(false)}
                          className="px-3 py-1.5 text-xs text-[#8A7B6C] cursor-pointer"
                        >
                          {lang === 'zh' ? '取消' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          {lang === 'zh' ? '保存' : 'Save'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {data.testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={t.author}
                            onChange={(e) =>
                              updateTestimonial(t.id, { author: e.target.value })
                            }
                            className="px-2.5 py-1 rounded-lg bg-[#090705] border border-[#FAF0E0]/12 text-xs font-semibold text-[#FAF6F0]"
                          />
                          <button
                            type="button"
                            onClick={() => deleteTestimonial(t.id)}
                            className="p-1.5 text-[#8A7B6C] hover:text-[#E57358] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={t.quoteZh}
                          onChange={(e) =>
                            updateTestimonial(t.id, { quoteZh: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#CBBBA8]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: SETTINGS */}
              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-3">
                    <h3 className="font-display text-lg font-semibold text-[#F0B857]">
                      {lang === 'zh' ? '门店资料' : 'Venue Info'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">WhatsApp</span>
                        <input
                          type="text"
                          value={data.venue.whatsappNumber}
                          onChange={(e) =>
                            updateVenueSettings({ whatsappNumber: e.target.value })
                          }
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">
                          {lang === 'zh' ? '显示电话' : 'Display Phone'}
                        </span>
                        <input
                          type="text"
                          value={data.venue.phoneDisplay}
                          onChange={(e) =>
                            updateVenueSettings({ phoneDisplay: e.target.value })
                          }
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">
                          {lang === 'zh' ? '营业时间' : 'Hours'}
                        </span>
                        <input
                          type="text"
                          value={data.venue.hoursDisplay}
                          onChange={(e) =>
                            updateVenueSettings({ hoursDisplay: e.target.value })
                          }
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">Email</span>
                        <input
                          type="email"
                          value={data.venue.email}
                          onChange={(e) => updateVenueSettings({ email: e.target.value })}
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="text-[11px] text-[#8A7B6C]">Facebook Page URL</span>
                        <input
                          type="url"
                          value={data.venue.facebookUrl}
                          onChange={(e) =>
                            updateVenueSettings({ facebookUrl: e.target.value })
                          }
                          placeholder="https://www.facebook.com/..."
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="text-[11px] text-[#8A7B6C]">
                          {lang === 'zh' ? '完整地址' : 'Address'}
                        </span>
                        <input
                          type="text"
                          value={data.venue.address}
                          onChange={(e) => updateVenueSettings({ address: e.target.value })}
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">
                          {lang === 'zh' ? '推广语 (中)' : 'Promo (ZH)'}
                        </span>
                        <input
                          type="text"
                          value={data.promoBannerZh}
                          onChange={(e) =>
                            updatePromoBanner(e.target.value, data.promoBannerEn)
                          }
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] text-[#8A7B6C]">
                          {lang === 'zh' ? '推广语 (EN)' : 'Promo (EN)'}
                        </span>
                        <input
                          type="text"
                          value={data.promoBannerEn}
                          onChange={(e) =>
                            updatePromoBanner(data.promoBannerZh, e.target.value)
                          }
                          className="mt-1 w-full px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs text-[#FAF6F0]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Change Admin Passcode */}
                  <form
                    onSubmit={handlePinChangeSubmit}
                    className="p-5 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] space-y-3"
                  >
                    <div className="flex items-center gap-2 text-[#F0B857]">
                      <KeyRound className="w-4 h-4" />
                      <h3 className="font-display text-lg font-semibold">
                        {lang === 'zh' ? '修改管理密码' : 'Change Passcode'}
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="password"
                        inputMode="numeric"
                        value={curPin}
                        onChange={(e) => setCurPin(e.target.value)}
                        placeholder={lang === 'zh' ? '当前密码' : 'Current PIN'}
                        className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                      />
                      <input
                        type="password"
                        inputMode="numeric"
                        value={nextPin}
                        onChange={(e) => setNextPin(e.target.value)}
                        placeholder={lang === 'zh' ? '新密码 (4-8位数字)' : 'New PIN (4-8 digits)'}
                        className="px-3 py-2 rounded-xl bg-[#090705] border border-[#FAF0E0]/12 text-xs font-mono text-[#FAF6F0]"
                      />
                      <button
                        type="submit"
                        className="py-2 px-4 btn-gold rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        {lang === 'zh' ? '更新密码' : 'Update PIN'}
                      </button>
                    </div>
                    {pinChangeMsg && (
                      <p className="text-xs text-[#F0B857]">{pinChangeMsg}</p>
                    )}
                  </form>

                  {/* Data Import / Export / Reset */}
                  <div className="p-5 rounded-2xl bg-[#15110D] border border-[#FAF0E0]/[0.09] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF6F0]/[0.07] hover:bg-[#FAF6F0]/14 text-xs font-medium cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'zh' ? '导出备份 JSON' : 'Export JSON'}</span>
                      </button>

                      <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF6F0]/[0.07] hover:bg-[#FAF6F0]/14 text-xs font-medium cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{lang === 'zh' ? '导入备份 JSON' : 'Import JSON'}</span>
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={handleImportJson}
                        />
                      </label>
                    </div>

                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E57358]/35 text-xs text-[#E57358] hover:bg-[#E57358]/10 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{lang === 'zh' ? '恢复默认' : 'Factory Reset'}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetToDefaults();
                            setConfirmReset(false);
                          }}
                          className="px-4 py-2 rounded-xl bg-[#E57358] text-white text-xs font-semibold cursor-pointer"
                        >
                          {lang === 'zh' ? '确认重置' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="px-3 py-2 text-xs text-[#8A7B6C] cursor-pointer"
                        >
                          {lang === 'zh' ? '取消' : 'Cancel'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
