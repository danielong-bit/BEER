import React, { useState } from 'react';
import {
  useSiteData,
  BeerStyle,
  SiteAssets,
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
  Star,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    data,
    lang,
    isAdminOpen,
    setIsAdminOpen,
    isAdminUnlocked,
    unlockAdmin,
    lockAdmin,
    updateDrink,
    addDrink,
    deleteDrink,
    updateExperience,
    updateGalleryItem,
    updateTestimonial,
    addTestimonial,
    deleteTestimonial,
    updateAsset,
    updatePromoBanner,
    resetToDefaults,
    showToast,
  } = useSiteData();

  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [activeTab, setActiveTab] = useState<'drinks' | 'experiences' | 'media' | 'reviews'>('drinks');
  const [confirmReset, setConfirmReset] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRoleZh, setNewRoleZh] = useState('VIP 桌位常客');
  const [newRoleEn, setNewRoleEn] = useState('VIP Regular');
  const [newCategory, setNewCategory] = useState<'vip-pr' | 'beer' | 'karaoke' | 'snooker' | 'party'>('vip-pr');
  const [newQuoteZh, setNewQuoteZh] = useState('');
  const [newQuoteEn, setNewQuoteEn] = useState('');
  const [newTagZh, setNewTagZh] = useState('超棒现场体验');
  const [newTagEn, setNewTagEn] = useState('Great Experience');

  // New drink form state
  const [showAddDrink, setShowAddDrink] = useState(false);
  const [newBrand, setNewBrand] = useState('');
  const [newStyle, setNewStyle] = useState<BeerStyle>('lager');
  const [newAbv, setNewAbv] = useState('5.0%');
  const [newBucket1, setNewBucket1] = useState('RM118');
  const [newBucket2, setNewBucket2] = useState('RM228');
  const [newCarton, setNewCarton] = useState('RM430');
  const [newTaglineZh, setNewTaglineZh] = useState('精选生啤 · 冰爽顺滑');
  const [newTaglineEn, setNewTaglineEn] = useState('Premium Draft · Crisp & Cold');

  if (!isAdminOpen) return null;

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = unlockAdmin(passcodeInput);
    if (!ok) {
      setPasscodeError(true);
    } else {
      setPasscodeError(false);
      setPasscodeInput('');
    }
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
      liquidColor: newStyle === 'stout' ? '#1B110C' : '#E5AC53',
      foamColor: newStyle === 'stout' ? '#E8D5B7' : '#FAF3E6',
      taglineZh: newTaglineZh,
      taglineEn: newTaglineEn,
      noteZh: '店长推荐特选酒水套餐。',
      noteEn: 'Manager featured table drink package.',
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
      showToast(lang === 'zh' ? '图片读取失败，请重试' : 'Image upload failed');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wonderful9-cms-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'zh' ? '配置 JSON 已导出' : 'Configuration JSON exported');
  };

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Wonderful 9 Admin Studio Workbench"
    >
      {/* Passcode Lock Screen */}
      {!isAdminUnlocked ? (
        <div className="w-full max-w-md earth-card rounded-3xl p-8 text-[#FAF6F0]">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E8D9C5]/12">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-[#E5AC53]" />
              <span className="text-xs font-semibold tracking-[0.14em] text-[#E5AC53]">
                {lang === 'zh' ? '工作台验证 · ADMIN STUDIO' : 'ADMIN STUDIO ACCESS'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              className="p-1.5 text-[#A69686] hover:text-[#FAF6F0] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
            {lang === 'zh' ? '解锁价格与图片管理后台' : 'Unlock Price & Media Workbench'}
          </h3>
          <p className="text-xs text-[#DECFC0] mt-2 leading-relaxed">
            {lang === 'zh'
              ? '请输入管理通行码以编辑啤酒桶装/整箱价格、美女 PR 板块及上传店内实景图片。默认管理通行码为 8888。'
              : 'Enter the manager passcode to edit beer prices, PR & nightlife cards, and upload venue photos. Default passcode: 8888.'}
          </p>

          <form onSubmit={handlePasscodeSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#DECFC0] mb-2">
                {lang === 'zh' ? '管理通行码 / Passcode' : 'Manager Passcode'}
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  setPasscodeError(false);
                }}
                placeholder="8888"
                autoFocus
                className="w-full px-4 py-3 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/20 text-[#FAF6F0] font-mono text-base tracking-widest focus:border-[#E5AC53] focus:outline-none"
              />
              {passcodeError && (
                <p className="text-xs text-[#E57358] mt-2">
                  {lang === 'zh'
                    ? '通行码不正确，请输入 8888'
                    : 'Incorrect passcode. Please enter 8888.'}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 px-4 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {lang === 'zh' ? '验证并进入工作台' : 'Unlock Workbench'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPasscodeInput('8888');
                  unlockAdmin('8888');
                }}
                className="py-3 px-4 rounded-xl border border-[#E8D9C5]/20 text-xs font-mono text-[#DECFC0] hover:text-[#FAF6F0] hover:border-[#E5AC53]/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'zh' ? '一键填入 8888' : 'Quick Fill 8888'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Unlocked Full SaaS Workbench */
        <div className="w-full max-w-[1180px] h-[88vh] bg-[#120E0B] rounded-3xl border border-[#E8D9C5]/18 text-[#FAF6F0] flex flex-col shadow-2xl overflow-hidden">
          {/* Workbench Top Header */}
          <div className="px-6 py-4 bg-gradient-to-r from-[#1A1410] to-[#140F0C] border-b border-[#E8D9C5]/12 flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold tracking-tight text-[#FAF6F0] whitespace-nowrap">
                Wonderful 9 · {lang === 'zh' ? '店长管理工作台' : 'Admin Studio'}
              </span>
              <span className="text-xs text-[#A69686]" aria-hidden="true">
                /
              </span>
              <span className="text-xs text-[#E5AC53]">
                {lang === 'zh' ? '实时自动保存至浏览器' : 'Auto-saved to LocalStorage'}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8D9C5]/15 text-xs text-[#DECFC0] hover:border-[#E5AC53] hover:text-[#E5AC53] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                {lang === 'zh' ? '导出配置' : 'Export JSON'}
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8D9C5]/15 text-xs text-[#DECFC0] hover:text-[#E57358] hover:border-[#E57358] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {lang === 'zh' ? '恢复默认数据' : 'Reset Defaults'}
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      resetToDefaults();
                      setConfirmReset(false);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#C96444] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'zh' ? '确认恢复默认' : 'Confirm Reset'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-2 text-xs text-[#A69686] hover:text-[#FAF6F0] cursor-pointer"
                  >
                    {lang === 'zh' ? '取消' : 'Cancel'}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={lockAdmin}
                className="px-3 py-2 text-xs text-[#A69686] hover:text-[#FAF6F0] cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'zh' ? '锁定退出' : 'Lock'}
              </button>

              <button
                type="button"
                onClick={() => setIsAdminOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                <Check className="w-3.5 h-3.5" />
                {lang === 'zh' ? '完成并查看前台' : 'Done & Preview'}
              </button>
            </div>
          </div>

          {/* Workbench Main Body: Sidebar + Viewport */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 bg-[#15100C] border-b md:border-b-0 md:border-r border-[#E8D9C5]/10 p-4 flex md:flex-col gap-2 shrink-0 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('drinks')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium text-left transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'drinks'
                    ? 'btn-amber-gradient font-semibold'
                    : 'text-[#DECFC0] hover:bg-[#1E1712] hover:text-[#FAF6F0]'
                }`}
              >
                <Beer className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'zh' ? '01 · 酒水菜单与价格' : '01 · Beer Menu & Prices'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('experiences')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium text-left transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'experiences'
                    ? 'btn-amber-gradient font-semibold'
                    : 'text-[#DECFC0] hover:bg-[#1E1712] hover:text-[#FAF6F0]'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'zh'
                    ? '02 · 美女 PR 与娱乐卡片'
                    : '02 · PR & Nightlife Cards'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('media')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium text-left transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'media'
                    ? 'btn-amber-gradient font-semibold'
                    : 'text-[#DECFC0] hover:bg-[#1E1712] hover:text-[#FAF6F0]'
                }`}
              >
                <ImageIcon className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'zh' ? '03 · 全站图片与公告' : '03 · Venue Photos & Banner'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium text-left transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'reviews'
                    ? 'btn-amber-gradient font-semibold'
                    : 'text-[#DECFC0] hover:bg-[#1E1712] hover:text-[#FAF6F0]'
                }`}
              >
                <MessageSquareQuote className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'zh' ? '04 · 顾客好评与跑马灯' : '04 · Customer Reviews'}
                </span>
              </button>
            </aside>

            {/* Content Viewport */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* TAB 1: DRINKS & PRICING MATRIX */}
              {activeTab === 'drinks' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E8D9C5]/10">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                        {lang === 'zh'
                          ? '啤酒桶装 / 双桶 / 整箱价格管理'
                          : 'Beer Bucket, Combo & Carton Price Matrix'}
                      </h3>
                      <p className="text-xs text-[#DECFC0] mt-1">
                        {lang === 'zh'
                          ? '直接修改任意单元格即可实时更新前台菜单与滚动倾注展示台。如无整箱供应请留空。'
                          : 'Edit any field below to immediately update the live storefront menu and interactive pour showcase.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddDrink((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      {lang === 'zh' ? '新增啤酒品牌' : 'Add Beer Brand'}
                    </button>
                  </div>

                  {/* Add New Drink Drawer */}
                  {showAddDrink && (
                    <form
                      onSubmit={handleCreateDrink}
                      className="my-6 p-6 earth-card rounded-2xl !border-[#E5AC53]/40 space-y-4"
                    >
                      <div className="text-xs font-semibold tracking-wider text-[#E5AC53]">
                        {lang === 'zh' ? '新增酒水条目' : 'NEW BEER PACKAGE'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        <label className="block sm:col-span-2">
                          <span className="text-xs text-[#DECFC0]">
                            {lang === 'zh' ? '品牌名称' : 'Brand Name'}
                          </span>
                          <input
                            type="text"
                            value={newBrand}
                            onChange={(e) => setNewBrand(e.target.value)}
                            placeholder="e.g. Kronenbourg 1664"
                            required
                            className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm text-[#FAF6F0]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">
                            {lang === 'zh' ? '酒体类型' : 'Style'}
                          </span>
                          <select
                            value={newStyle}
                            onChange={(e) => setNewStyle(e.target.value as BeerStyle)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm text-[#FAF6F0]"
                          >
                            <option value="lager">Golden Lager</option>
                            <option value="stout">Dark Stout</option>
                          </select>
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">1 Bucket</span>
                          <input
                            type="text"
                            value={newBucket1}
                            onChange={(e) => setNewBucket1(e.target.value)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm font-mono tabular-nums text-[#FAF6F0]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">2 Buckets</span>
                          <input
                            type="text"
                            value={newBucket2}
                            onChange={(e) => setNewBucket2(e.target.value)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm font-mono tabular-nums text-[#FAF6F0]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">
                            1 Carton ({lang === 'zh' ? '可选' : 'Opt'})
                          </span>
                          <input
                            type="text"
                            value={newCarton}
                            onChange={(e) => setNewCarton(e.target.value)}
                            placeholder="RM430 or blank"
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm font-mono tabular-nums text-[#FAF6F0]"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">ABV %</span>
                          <input
                            type="text"
                            value={newAbv}
                            onChange={(e) => setNewAbv(e.target.value)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm font-mono tabular-nums text-[#FAF6F0]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">
                            {lang === 'zh' ? '中文风味简述' : 'Chinese Tagline'}
                          </span>
                          <input
                            type="text"
                            value={newTaglineZh}
                            onChange={(e) => setNewTaglineZh(e.target.value)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm text-[#FAF6F0]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-[#DECFC0]">
                            {lang === 'zh' ? '英文风味简述' : 'English Tagline'}
                          </span>
                          <input
                            type="text"
                            value={newTaglineEn}
                            onChange={(e) => setNewTaglineEn(e.target.value)}
                            className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/18 text-sm text-[#FAF6F0]"
                          />
                        </label>
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddDrink(false)}
                          className="px-4 py-2 text-xs text-[#A69686] hover:text-[#FAF6F0] cursor-pointer"
                        >
                          {lang === 'zh' ? '取消' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          {lang === 'zh' ? '保存新品牌' : 'Save Brand'}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Drink Rows Editor */}
                  <div className="mt-6 space-y-4">
                    {data.drinks.map((drink) => (
                      <div
                        key={drink.id}
                        className="p-5 earth-card rounded-2xl space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
                          <label className="block lg:col-span-2">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '品牌名称' : 'Brand'}
                            </span>
                            <input
                              type="text"
                              value={drink.brand}
                              onChange={(e) =>
                                updateDrink(drink.id, { brand: e.target.value })
                              }
                              className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm font-semibold text-[#FAF6F0]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '1 桶价格' : '1 Bucket'}
                            </span>
                            <input
                              type="text"
                              value={drink.bucket1}
                              onChange={(e) =>
                                updateDrink(drink.id, { bucket1: e.target.value })
                              }
                              className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#E5AC53]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '2 桶价格' : '2 Buckets'}
                            </span>
                            <input
                              type="text"
                              value={drink.bucket2}
                              onChange={(e) =>
                                updateDrink(drink.id, { bucket2: e.target.value })
                              }
                              className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#E5AC53]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '1 箱价格 (空=无)' : '1 Carton'}
                            </span>
                            <input
                              type="text"
                              value={drink.carton ?? ''}
                              placeholder="—"
                              onChange={(e) =>
                                updateDrink(drink.id, {
                                  carton: e.target.value.trim()
                                    ? e.target.value
                                    : null,
                                })
                              }
                              className="mt-1.5 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm font-mono tabular-nums text-[#E5AC53]"
                            />
                          </label>

                          <div className="flex items-center justify-between lg:justify-end gap-2">
                            <select
                              value={drink.style}
                              onChange={(e) =>
                                updateDrink(drink.id, {
                                  style: e.target.value as BeerStyle,
                                  liquidColor:
                                    e.target.value === 'stout'
                                      ? '#1B110C'
                                      : '#E5AC53',
                                })
                              }
                              className="px-2.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#DECFC0]"
                            >
                              <option value="lager">Lager (Gold)</option>
                              <option value="stout">Stout (Dark)</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => deleteDrink(drink.id)}
                              className="p-2 rounded-xl text-[#A69686] hover:text-[#E57358] border border-transparent hover:border-[#E57358]/30 transition-colors cursor-pointer"
                              title={lang === 'zh' ? '删除该品牌' : 'Delete brand'}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E8D9C5]/10">
                          <label className="block">
                            <span className="text-[11px] text-[#A69686]">
                              {lang === 'zh' ? '中文描述' : 'Chinese Description'}
                            </span>
                            <input
                              type="text"
                              value={drink.taglineZh}
                              onChange={(e) =>
                                updateDrink(drink.id, { taglineZh: e.target.value })
                              }
                              className="mt-1 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/12 text-xs text-[#DECFC0]"
                            />
                          </label>
                          <label className="block">
                            <span className="text-[11px] text-[#A69686]">
                              {lang === 'zh' ? '英文描述' : 'English Description'}
                            </span>
                            <input
                              type="text"
                              value={drink.taglineEn}
                              onChange={(e) =>
                                updateDrink(drink.id, { taglineEn: e.target.value })
                              }
                              className="mt-1 w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/12 text-xs text-[#DECFC0]"
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: VIP PR, KARAOKE, SNOOKER & BUFFET CARDS */}
              {activeTab === 'experiences' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-[#E8D9C5]/10">
                    <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                      {lang === 'zh'
                        ? '美女 PR、开放麦唱 K、桌球与包场板块管理'
                        : 'Edit VIP PR, Open Mic Karaoke, Snooker & Buffet Cards'}
                    </h3>
                    <p className="text-xs text-[#DECFC0] mt-1">
                      {lang === 'zh'
                        ? '可随时上传新照片（例如最新驻场活动、美女 PR 宣传照、球台实拍）或修改中英文文案。'
                        : 'Upload new photos from your device or edit bilingual copy for each experience zone.'}
                    </p>
                  </div>

                  {data.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-6 earth-card rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-6"
                    >
                      {/* Image Preview & Upload */}
                      <div className="lg:col-span-4 space-y-3">
                        <div className="aspect-[16/10] w-full rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 overflow-hidden">
                          <ResilientImage
                            src={exp.image}
                            alt={exp.titleZh}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="inline-flex items-center justify-center gap-2 px-3 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'zh' ? '上传本地图片替换' : 'Upload Photo File'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (dataUrl) =>
                                  updateExperience(exp.id, { image: dataUrl })
                                )
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={exp.image.startsWith('data:') ? '' : exp.image}
                            placeholder={
                              exp.image.startsWith('data:')
                                ? lang === 'zh'
                                  ? '已使用上传的本地图片 (或输入新图片网址)'
                                  : 'Using uploaded local photo (or paste URL)'
                                : '/images/...'
                            }
                            onChange={(e) =>
                              updateExperience(exp.id, { image: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs font-mono text-[#DECFC0]"
                          />
                        </div>
                      </div>

                      {/* Text Fields */}
                      <div className="lg:col-span-8 space-y-4">
                        <div className="text-xs font-semibold text-[#E5AC53]">
                          {exp.index} {exp.kickerZh}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '中文主标题' : 'Chinese Headline'}
                            </span>
                            <input
                              type="text"
                              value={exp.titleZh}
                              onChange={(e) =>
                                updateExperience(exp.id, { titleZh: e.target.value })
                              }
                              className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm text-[#FAF6F0]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '英文主标题' : 'English Headline'}
                            </span>
                            <input
                              type="text"
                              value={exp.titleEn}
                              onChange={(e) =>
                                updateExperience(exp.id, { titleEn: e.target.value })
                              }
                              className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-sm text-[#FAF6F0]"
                            />
                          </label>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '中文详细介绍' : 'Chinese Body'}
                            </span>
                            <textarea
                              rows={3}
                              value={exp.bodyZh}
                              onChange={(e) =>
                                updateExperience(exp.id, { bodyZh: e.target.value })
                              }
                              className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#DECFC0]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs text-[#DECFC0]">
                              {lang === 'zh' ? '英文详细介绍' : 'English Body'}
                            </span>
                            <textarea
                              rows={3}
                              value={exp.bodyEn}
                              onChange={(e) =>
                                updateExperience(exp.id, { bodyEn: e.target.value })
                              }
                              className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#DECFC0]"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: VENUE PHOTOS, GALLERY & PROMO BANNER */}
              {activeTab === 'media' && (
                <div className="space-y-8">
                  {/* Top Promo Banner Editor */}
                  <div className="p-6 earth-card rounded-2xl space-y-4">
                    <h4 className="font-display text-xl font-semibold text-[#FAF6F0]">
                      {lang === 'zh'
                        ? '顶部夜场推广公告栏'
                        : 'Top Promotional Announcement Strip'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs text-[#DECFC0]">
                          {lang === 'zh' ? '中文推广语' : 'Chinese Promo Text'}
                        </span>
                        <input
                          type="text"
                          value={data.promoBannerZh}
                          onChange={(e) =>
                            updatePromoBanner(e.target.value, data.promoBannerEn)
                          }
                          className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs text-[#DECFC0]">
                          {lang === 'zh' ? '英文推广语' : 'English Promo Text'}
                        </span>
                        <input
                          type="text"
                          value={data.promoBannerEn}
                          onChange={(e) =>
                            updatePromoBanner(data.promoBannerZh, e.target.value)
                          }
                          className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Primary Site Assets (Hero & Storefront) */}
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#FAF6F0] mb-4">
                      {lang === 'zh'
                        ? '首屏主视觉与门店照片'
                        : 'Hero & Storefront Visual Assets'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {(
                        [
                          {
                            key: 'heroMain',
                            labelZh: '首屏主图 (门店入口)',
                            labelEn: 'Hero Main Photo',
                          },
                          {
                            key: 'heroInset',
                            labelZh: '首屏画中画 (桌球/唱K)',
                            labelEn: 'Hero Inset Photo',
                          },
                          {
                            key: 'groupBuffet',
                            labelZh: '聚会自助餐横幅图',
                            labelEn: 'Group Buffet Photo',
                          },
                          {
                            key: 'visitStorefront',
                            labelZh: '底部门店实景图',
                            labelEn: 'Visit Section Photo',
                          },
                        ] as { key: keyof SiteAssets; labelZh: string; labelEn: string }[]
                      ).map((slot) => (
                        <div
                          key={slot.key}
                          className="p-4 earth-card rounded-2xl flex flex-col justify-between gap-3"
                        >
                          <div className="text-xs font-semibold text-[#E5AC53]">
                            {lang === 'zh' ? slot.labelZh : slot.labelEn}
                          </div>
                          <div className="aspect-[4/3] rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/12 overflow-hidden">
                            <ResilientImage
                              src={data.assets[slot.key]}
                              alt={slot.labelEn}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <label className="inline-flex items-center justify-center gap-1.5 py-2 px-3 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'zh' ? '上传新图片' : 'Upload File'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (dataUrl) =>
                                  updateAsset(slot.key, dataUrl)
                                )
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={
                              data.assets[slot.key].startsWith('data:')
                                ? ''
                                : data.assets[slot.key]
                            }
                            placeholder={
                              lang === 'zh' ? '或粘贴图片 URL' : 'Or paste image URL'
                            }
                            onChange={(e) =>
                              updateAsset(slot.key, e.target.value)
                            }
                            className="w-full px-3 py-1.5 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-[11px] font-mono text-[#DECFC0]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gallery Items Editor */}
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#FAF6F0] mb-4">
                      {lang === 'zh' ? '店内实景相册管理' : 'Venue Gallery Photos'}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {data.gallery.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 earth-card rounded-2xl space-y-3"
                        >
                          <div className="aspect-[4/3] rounded-xl bg-[#0D0A08] overflow-hidden border border-[#E8D9C5]/10">
                            <ResilientImage
                              src={item.image}
                              alt={item.titleZh}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <label className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'zh' ? '上传相册照片' : 'Upload Gallery Photo'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (dataUrl) =>
                                  updateGalleryItem(item.id, { image: dataUrl })
                                )
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={item.titleZh}
                            onChange={(e) =>
                              updateGalleryItem(item.id, { titleZh: e.target.value })
                            }
                            placeholder="中文标题"
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                          <input
                            type="text"
                            value={item.titleEn}
                            onChange={(e) =>
                              updateGalleryItem(item.id, { titleEn: e.target.value })
                            }
                            placeholder="English Title"
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CUSTOMER TESTIMONIALS & MARQUEE HIGHLIGHTS */}
              {activeTab === 'reviews' && (
                <div className="space-y-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E8D9C5]/10">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                        {lang === 'zh' ? '顾客好评与跑马灯管理' : 'Customer Reviews & Marquee Highlights'}
                      </h3>
                      <p className="text-xs text-[#DECFC0] mt-1">
                        {lang === 'zh'
                          ? '在此管理前台跑马灯滚动的真实夜生活好评（PR 互动、冰啤、唱 K、桌球、包场）。'
                          : 'Manage testimonials displayed across the live customer marquee ticker.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddReview((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'zh' ? '新增顾客好评' : 'Add Testimonial'}</span>
                    </button>
                  </div>

                  {/* Add New Review Form */}
                  {showAddReview && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newAuthor.trim() || !newQuoteZh.trim()) return;
                        addTestimonial({
                          author: newAuthor.trim(),
                          roleZh: newRoleZh.trim() || '常客',
                          roleEn: newRoleEn.trim() || 'Regular',
                          category: newCategory,
                          rating: 5,
                          dateZh: '刚刚',
                          dateEn: 'Just now',
                          quoteZh: newQuoteZh.trim(),
                          quoteEn: newQuoteEn.trim() || newQuoteZh.trim(),
                          verified: true,
                          highlightTagZh: newTagZh.trim(),
                          highlightTagEn: newTagEn.trim(),
                        });
                        setNewAuthor('');
                        setNewQuoteZh('');
                        setNewQuoteEn('');
                        setShowAddReview(false);
                      }}
                      className="p-6 rounded-2xl bg-[#1A1410] border border-[#E5AC53]/30 space-y-4"
                    >
                      <h4 className="text-sm font-semibold text-[#E5AC53]">
                        {lang === 'zh' ? '录入新好评' : 'Enter New Review'}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '顾客昵称 / 姓名' : 'Author Name'}
                          </span>
                          <input
                            type="text"
                            required
                            value={newAuthor}
                            onChange={(e) => setNewAuthor(e.target.value)}
                            placeholder="例如：Ah Wei (Kepong)"
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '所属分类' : 'Category'}
                          </span>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          >
                            <option value="vip-pr">美女 PR 助兴 (VIP PR)</option>
                            <option value="beer">冰爽生啤 (Beer)</option>
                            <option value="karaoke">开放麦唱 K (Karaoke)</option>
                            <option value="snooker">霓虹桌球 (Snooker)</option>
                            <option value="party">自助与包场 (Buffet/Party)</option>
                          </select>
                        </label>

                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '中文亮点标签' : 'Highlight Tag (Zh)'}
                          </span>
                          <input
                            type="text"
                            value={newTagZh}
                            onChange={(e) => setNewTagZh(e.target.value)}
                            placeholder="例如：美女 PR 互动好"
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '英文亮点标签' : 'Highlight Tag (En)'}
                          </span>
                          <input
                            type="text"
                            value={newTagEn}
                            onChange={(e) => setNewTagEn(e.target.value)}
                            placeholder="e.g. Great PR Hostesses"
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '顾客身份 (中/英)' : 'Role / Title'}
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={newRoleZh}
                              onChange={(e) => setNewRoleZh(e.target.value)}
                              placeholder="VIP 卡座常客"
                              className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                            />
                            <input
                              type="text"
                              value={newRoleEn}
                              onChange={(e) => setNewRoleEn(e.target.value)}
                              placeholder="VIP Regular"
                              className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                            />
                          </div>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '中文好评内容 *' : 'Chinese Quote *'}
                          </span>
                          <textarea
                            required
                            rows={3}
                            value={newQuoteZh}
                            onChange={(e) => setNewQuoteZh(e.target.value)}
                            placeholder="输入简短好评..."
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </label>

                        <label className="block">
                          <span className="block text-xs text-[#DECFC0] mb-1">
                            {lang === 'zh' ? '英文翻译 (可选)' : 'English Quote (Optional)'}
                          </span>
                          <textarea
                            rows={3}
                            value={newQuoteEn}
                            onChange={(e) => setNewQuoteEn(e.target.value)}
                            placeholder="Enter English quote..."
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </label>
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddReview(false)}
                          className="px-4 py-2 rounded-xl border border-[#E8D9C5]/15 text-xs text-[#DECFC0]"
                        >
                          {lang === 'zh' ? '取消' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 btn-amber-gradient rounded-xl text-xs font-semibold cursor-pointer"
                        >
                          {lang === 'zh' ? '立即保存好评' : 'Save Testimonial'}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* List of Current Reviews */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(data.testimonials || []).map((t) => (
                      <div
                        key={t.id}
                        className="p-5 rounded-2xl bg-[#16110D] border border-[#E8D9C5]/12 flex flex-col justify-between space-y-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#261E17] text-[#E5AC53] border border-[#E5AC53]/25">
                              {t.highlightTagZh}
                            </span>
                            <div className="flex text-[#E5AC53]">
                              <Star className="w-3 h-3 fill-[#E5AC53]" />
                              <Star className="w-3 h-3 fill-[#E5AC53]" />
                              <Star className="w-3 h-3 fill-[#E5AC53]" />
                              <Star className="w-3 h-3 fill-[#E5AC53]" />
                              <Star className="w-3 h-3 fill-[#E5AC53]" />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteTestimonial(t.id)}
                            className="p-1.5 rounded-lg text-[#A69686] hover:text-[#E57358] transition-colors cursor-pointer"
                            title="删除"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] text-[#A69686] mb-1">
                            {lang === 'zh' ? '好评内容 (中文)' : 'Chinese Quote'}
                          </label>
                          <textarea
                            rows={2}
                            value={t.quoteZh}
                            onChange={(e) =>
                              updateTestimonial(t.id, { quoteZh: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-[#A69686] mb-0.5">
                              {lang === 'zh' ? '顾客昵称' : 'Author'}
                            </label>
                            <input
                              type="text"
                              value={t.author}
                              onChange={(e) =>
                                updateTestimonial(t.id, { author: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-[#A69686] mb-0.5">
                              {lang === 'zh' ? '标签亮点' : 'Tag'}
                            </label>
                            <input
                              type="text"
                              value={t.highlightTagZh}
                              onChange={(e) =>
                                updateTestimonial(t.id, { highlightTagZh: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#0D0A08] border border-[#E8D9C5]/15 text-xs text-[#FAF6F0]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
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
