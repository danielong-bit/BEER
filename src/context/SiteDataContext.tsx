import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

export type BeerStyle = 'lager' | 'stout' | 'wheat';

export interface DrinkPackage {
  id: string;
  brand: string;
  style: BeerStyle;
  abv: string;
  temp: string;
  bucket1: string;
  bucket2: string;
  carton: string | null;
  image?: string;
  liquidColor: string;
  foamColor: string;
  taglineZh: string;
  taglineEn: string;
  noteZh: string;
  noteEn: string;
  featured?: boolean;
  soldOut?: boolean;
}

export interface SpecialEvent {
  id: string;
  active: boolean;
  badgeZh: string;
  badgeEn: string;
  titleZh: string;
  titleEn: string;
  dateIso: string;
  dateDisplayZh: string;
  dateDisplayEn: string;
  timeZh: string;
  timeEn: string;
  highlightZh: string;
  highlightEn: string;
  dressCodeZh: string;
  dressCodeEn: string;
  poster: string;
  accentColor: string;
  secondaryPhone?: string;
}

export interface HeroFraming {
  x: number; // 0 - 100 (%)
  y: number; // 0 - 100 (%)
  scale: number; // 1.0 - 2.0
}

export type ExperienceCategory = 'vip-pr' | 'karaoke' | 'snooker' | 'buffet';

export interface BentoExperience {
  id: string;
  index: string;
  category: ExperienceCategory;
  span: 'wide' | 'narrow';
  image: string;
  kickerZh: string;
  kickerEn: string;
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
  highlightsZh: string[];
  highlightsEn: string[];
  ctaZh: string;
  ctaEn: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  titleZh: string;
  titleEn: string;
  captionZh: string;
  captionEn: string;
  span: 'tall' | 'standard';
}

export interface SiteAssets {
  logo: string;
  heroMain: string;
  heroInset: string;
  groupBuffet: string;
  visitStorefront: string;
}

export interface TestimonialHighlight {
  id: string;
  author: string;
  roleZh: string;
  roleEn: string;
  category: 'vip-pr' | 'beer' | 'karaoke' | 'snooker' | 'party';
  rating: number;
  dateZh: string;
  dateEn: string;
  quoteZh: string;
  quoteEn: string;
  verified: boolean;
  highlightTagZh: string;
  highlightTagEn: string;
}

export interface VenueSettings {
  name: string;
  address: string;
  shortAddress: string;
  phoneDisplay: string;
  phoneInt: string;
  whatsappNumber: string;
  facebookUrl: string;
  email: string;
  hoursDisplay: string;
  mapsUrl: string;
  wazeUrl: string;
  embedMapUrl: string;
  statusOverride: 'auto' | 'open' | 'closed';
}

export interface CMSData {
  drinks: DrinkPackage[];
  events: SpecialEvent[];
  experiences: BentoExperience[];
  gallery: GalleryItem[];
  testimonials: TestimonialHighlight[];
  assets: SiteAssets;
  heroFraming: HeroFraming;
  promoBannerZh: string;
  promoBannerEn: string;
  venue: VenueSettings;
}

export interface SelectedDrinkChoice {
  brand: string;
  tierLabelZh: string;
  tierLabelEn: string;
  price: string;
}

export interface TabItem {
  key: string;
  drinkId: string;
  brand: string;
  tierKey: 'bucket1' | 'bucket2' | 'carton';
  tierLabelZh: string;
  tierLabelEn: string;
  unitPriceStr: string;
  unitPriceNum: number;
  qty: number;
}

const STORAGE_KEY = 'wonderful9_cms_v1';
const PIN_STORAGE_KEY = 'wonderful9_admin_pin_v1';
const DEFAULT_PIN = '5848';

export function parsePriceRM(priceStr: string | null | undefined): number {
  if (!priceStr) return 0;
  const cleaned = priceStr.replace(/[^0-9.]/g, '');
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

export const DEFAULT_HERO_FRAMING: HeroFraming = {
  x: 56,
  y: 22,
  scale: 1.04,
};

export const DEFAULT_VENUE_SETTINGS: VenueSettings = {
  name: 'Wonderful 9 Restaurant & Cafe',
  address: '46-1, Jln Metro Perdana Barat 3, Taman Usahawan Kepong, 52100 Kuala Lumpur, Malaysia',
  shortAddress: '46-1, Jln Metro Perdana Barat 3 · Kepong',
  phoneDisplay: '+60 19-954 3513',
  phoneInt: '+60199543513',
  whatsappNumber: '60199543513',
  facebookUrl: 'https://www.facebook.com/media/set?vanity=peggylow2&set=a.10222096485754683',
  email: 'wonderful9cafe@gmail.com',
  hoursDisplay: '15:30 – 02:00',
  mapsUrl:
    'https://www.google.com/maps/place/Wonderful+9+Restaurant+%26+Cafe/@3.2158354,101.6368203,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc47c2f6f36f4d:0x526663429a47b53!8m2!3d3.2158354!4d101.6394006!16s%2Fg%2F11ycdkp3qf?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D',
  wazeUrl:
    'https://waze.com/ul?q=46-1%20Jalan%20Metro%20Perdana%20Barat%203%20Taman%20Usahawan%20Kepong%2052100%20Kuala%20Lumpur&navigate=yes',
  embedMapUrl:
    'https://maps.google.com/maps?q=Wonderful%209%20Restaurant%20%26%20Cafe%2C%2046-1%20Jalan%20Metro%20Perdana%20Barat%203%2C%20Kepong%2C%20Kuala%20Lumpur&t=&z=16&ie=UTF8&iwloc=&output=embed',
  statusOverride: 'auto',
};

export const DEFAULT_EVENTS: SpecialEvent[] = [
  {
    id: 'evt-christmas-2026',
    active: true,
    badgeZh: '12/24 平安夜限定',
    badgeEn: 'DEC 24 · XMAS EVE',
    titleZh: '平安夜圣诞自助餐派对',
    titleEn: 'Christmas Eve Buffet Party',
    dateIso: '2026-12-24',
    dateDisplayZh: '2026年12月24日 (星期四)',
    dateDisplayEn: 'Thu, Dec 24, 2026',
    timeZh: '下午 3:30 开始',
    timeEn: 'Starting 3:30 PM',
    highlightZh: '圣诞自助餐 · 冰啤畅饮',
    highlightEn: 'Festive Buffet · Ice-Cold Beer',
    dressCodeZh: '红 · 白 (Red & White)',
    dressCodeEn: 'Red & White',
    poster: 'https://lh3.googleusercontent.com/d/1536Usso5EilHwnHyqnq3EIBNzo59o_qx',
    accentColor: '#E54D4D',
  },
  {
    id: 'evt-nye-2027',
    active: true,
    badgeZh: '12/31 跨年倒数',
    badgeEn: 'DEC 31 · NYE 2027',
    titleZh: '跨年倒数派对 · 迎接 2027',
    titleEn: 'New Year Countdown Party 2027',
    dateIso: '2026-12-31',
    dateDisplayZh: '2026年12月31日 (星期四)',
    dateDisplayEn: 'Thu, Dec 31, 2026',
    timeZh: '下午 3:30 起 · 营业至 2:00 AM',
    timeEn: 'From 3:30 PM · Till 2:00 AM',
    highlightZh: '丰盛自助餐 (Buffet) · 倒数狂欢',
    highlightEn: 'Grand Buffet · Midnight Countdown',
    dressCodeZh: '自由派对装著',
    dressCodeEn: 'Free & Festive',
    poster: 'https://lh3.googleusercontent.com/d/1V4BEY-M2CcHFeeWDoVJ-457z1nexoF36',
    accentColor: '#F0B857',
    secondaryPhone: '+60 19-757 6875',
  },
];

const DEFAULT_DRINK_IMAGES: Record<string, string> = {
  tiger: 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq',
  carlsberg: 'https://lh3.googleusercontent.com/d/1z2h6X4VVLL3gzO8g54yRx6eL4950r48H',
  heineken: 'https://lh3.googleusercontent.com/d/1Fx3kww_IZocSMbVqmIK4zc6s98mJ-f1B',
  guinness: 'https://lh3.googleusercontent.com/d/1lZiHf--B1_yil2TFh0I2zo5j2nojTgag',
};

export const DEFAULT_CMS_DATA: CMSData = {
  promoBannerZh: '12/24 圣诞自助餐 · 12/31 跨年倒数 2027 · 双桶冰啤 RM210',
  promoBannerEn: 'Dec 24 Xmas Buffet · Dec 31 NYE 2027 · 2-Bucket Beer RM210',
  venue: DEFAULT_VENUE_SETTINGS,
  heroFraming: DEFAULT_HERO_FRAMING,
  assets: {
    logo: '/images/wonderful-9-logo.png',
    heroMain: '/images/wonderful-9-storefront.png',
    heroInset: '/images/open-mic-singer.png',
    groupBuffet: '/images/buffet-pr-event.png',
    visitStorefront: '/images/wonderful-9-storefront.png',
  },
  events: DEFAULT_EVENTS,
  drinks: [
    {
      id: 'tiger',
      brand: 'Tiger',
      style: 'lager',
      abv: '5.0%',
      temp: '2°C',
      bucket1: 'RM108',
      bucket2: 'RM210',
      carton: 'RM410',
      image: 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq',
      liquidColor: '#E5A93C',
      foamColor: '#FAF3E6',
      taglineZh: '金奖拉格 · 冰爽利落',
      taglineEn: 'Golden Lager · Crisp & Cold',
      noteZh: '麦香浓郁、气泡充沛',
      noteEn: 'Bold malt, brisk carbonation',
      featured: true,
      soldOut: false,
    },
    {
      id: 'carlsberg',
      brand: 'Carlsberg',
      style: 'lager',
      abv: '5.0%',
      temp: '2°C',
      bucket1: 'RM108',
      bucket2: 'RM210',
      carton: 'RM410',
      image: 'https://lh3.googleusercontent.com/d/1z2h6X4VVLL3gzO8g54yRx6eL4950r48H',
      liquidColor: '#D99B26',
      foamColor: '#FBF6EC',
      taglineZh: '丹麦皮尔森 · 顺滑回甘',
      taglineEn: 'Danish Pilsner · Smooth Finish',
      noteZh: '酒花清香、久喝不腻',
      noteEn: 'Balanced hop aroma',
      featured: false,
      soldOut: false,
    },
    {
      id: 'heineken',
      brand: 'Heineken',
      style: 'lager',
      abv: '5.0%',
      temp: '1°C',
      bucket1: 'RM128',
      bucket2: 'RM256',
      carton: null,
      image: 'https://lh3.googleusercontent.com/d/1Fx3kww_IZocSMbVqmIK4zc6s98mJ-f1B',
      liquidColor: '#36B368',
      foamColor: '#FFFDF9',
      taglineZh: '全麦芽 · 清冽微苦',
      taglineEn: 'Pure Malt · Crisp A-Yeast',
      noteZh: 'VIP 卡座人气之选',
      noteEn: 'VIP table favorite',
      featured: false,
      soldOut: false,
    },
    {
      id: 'guinness',
      brand: 'Guinness Foreign Extra',
      style: 'stout',
      abv: '5.5%',
      temp: '4°C',
      bucket1: 'RM128',
      bucket2: 'RM256',
      carton: null,
      image: 'https://lh3.googleusercontent.com/d/1lZiHf--B1_yil2TFh0I2zo5j2nojTgag',
      liquidColor: '#3D251A',
      foamColor: '#E8D5B7',
      taglineZh: '深焙黑麦 · 绵密醇厚',
      taglineEn: 'Roasted Stout · Velvety Rich',
      noteZh: '咖啡黑巧风味、绵密奶泡',
      noteEn: 'Espresso & dark cocoa notes',
      featured: false,
      soldOut: false,
    },
  ],
  experiences: [
    {
      id: 'exp-pr',
      index: '01.',
      category: 'vip-pr',
      span: 'wide',
      image: '/images/custom-image.jpg.png',
      kickerZh: 'VIP HOSTESS',
      kickerEn: 'VIP HOSTESS',
      titleZh: '美女 PR 驻场',
      titleEn: 'VIP PR Hostesses',
      bodyZh: '斟酒祝酒 · 摇骰破冰 · 合唱互动',
      bodyEn: 'Toasts · Dice Games · Duets',
      highlightsZh: ['摇骰祝酒', '合唱点歌', 'VIP 卡座'],
      highlightsEn: ['Dice & Toasts', 'Karaoke Duets', 'VIP Booth'],
      ctaZh: '选此区域',
      ctaEn: 'Select Zone',
    },
    {
      id: 'exp-karaoke',
      index: '02.',
      category: 'karaoke',
      span: 'narrow',
      image: '/images/open-hours-snooker.png',
      kickerZh: 'OPEN MIC',
      kickerEn: 'OPEN MIC',
      titleZh: '巨幕开放麦',
      titleEn: 'Stage Karaoke',
      bodyZh: '中英粤万首曲库 · 无线双麦',
      bodyEn: 'Mandopop · Cantopop · Pro Dual Mics',
      highlightsZh: ['高清巨幕', '无线双麦'],
      highlightsEn: ['Giant Screen', 'Dual Mics'],
      ctaZh: '选此区域',
      ctaEn: 'Select Zone',
    },
    {
      id: 'exp-snooker',
      index: '03.',
      category: 'snooker',
      span: 'narrow',
      image: '/images/open-mic-singer.png',
      kickerZh: 'SNOOKER',
      kickerEn: 'SNOOKER',
      titleZh: '霓虹桌球',
      titleEn: 'Neon Snooker',
      bodyZh: '专业台呢 · 球台旁畅饮高脚桌',
      bodyEn: 'Pro Slate Tables · Drink Ledges',
      highlightsZh: ['比赛级台呢', '边打边喝'],
      highlightsEn: ['Slate Felt', 'Tableside Drinks'],
      ctaZh: '选此区域',
      ctaEn: 'Select Zone',
    },
    {
      id: 'exp-buffet',
      index: '04.',
      category: 'buffet',
      span: 'wide',
      image: '/images/buffet-pr-event.png',
      kickerZh: 'PRIVATE EVENT',
      kickerEn: 'PRIVATE EVENT',
      titleZh: '自助餐 · 包场派对',
      titleEn: 'Buffet & Takeovers',
      bodyZh: '10–80+ 人定制热食 · 整箱冰啤 · 生日布置',
      bodyEn: '10–80+ Pax · Hot Buffet · Bulk Cartons',
      highlightsZh: ['热食自助', '整箱特惠', '专属舞台'],
      highlightsEn: ['Hot Catering', 'Bulk Cartons', 'Stage Access'],
      ctaZh: '选此区域',
      ctaEn: 'Select Zone',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      image: '/images/custom-image.jpg.png',
      titleZh: '深夜满座',
      titleEn: 'Full House Energy',
      captionZh: 'Metro Prima · 至凌晨 2:00',
      captionEn: 'Metro Prima · Till 2:00 AM',
      span: 'tall',
    },
    {
      id: 'gal-2',
      image: '/images/open-hours-snooker.png',
      titleZh: '开放麦舞台',
      titleEn: 'Open Mic Stage',
      captionZh: '巨幕歌词 · 现场合唱',
      captionEn: 'Live Vocals · Concert Sound',
      span: 'standard',
    },
    {
      id: 'gal-3',
      image: '/images/open-mic-singer.png',
      titleZh: '霓虹球台',
      titleEn: 'Neon Snooker',
      captionZh: '冰啤配桌球',
      captionEn: 'Cold Beer & Crisp Breaks',
      span: 'standard',
    },
  ],
  testimonials: [
    {
      id: 'rev-1',
      author: 'Ah Wei (Kepong)',
      roleZh: 'VIP 卡座常客',
      roleEn: 'VIP Regular',
      category: 'vip-pr',
      rating: 5,
      dateZh: '上周五',
      dateEn: 'Last Fri',
      quoteZh: '带客户过来开 2 桶 Tiger，店里美女 PR 真的很会热场，摇骰子祝酒都很放得开，直接存酒下周再来！',
      quoteEn: 'Brought clients for 2 buckets of Tiger. PR hostesses kept the table electric with dice games—already booked next week!',
      verified: true,
      highlightTagZh: '美女 PR',
      highlightTagEn: 'VIP PR',
    },
    {
      id: 'rev-2',
      author: 'Marcus Tan',
      roleZh: '生啤爱好者',
      roleEn: 'Beer Lover',
      category: 'beer',
      rating: 5,
      dateZh: '4 天前',
      dateEn: '4d ago',
      quoteZh: '啤酒真的够冰！杯子全都是冰镇过的，RM108 一桶在甲洞性价比天花板，续冰块也特别快。',
      quoteEn: 'Genuinely frosty cold beer and mugs! RM108 a bucket is unbeatable in Kepong, with lightning-fast ice refills.',
      verified: true,
      highlightTagZh: '极冰生啤',
      highlightTagEn: 'Frosty Beer',
    },
    {
      id: 'rev-3',
      author: 'Jessie & Girls Crew',
      roleZh: '开放麦唱 K',
      roleEn: 'Karaoke Crew',
      category: 'karaoke',
      rating: 5,
      dateZh: '周六',
      dateEn: 'Sat Night',
      quoteZh: '开放麦音响出乎意料的好！无线双麦混响特别舒服，全场一起大合唱比包厢热烈多了！',
      quoteEn: 'Top-tier open mic acoustics! Dual wireless mics with smooth reverb—the whole room sang along.',
      verified: true,
      highlightTagZh: '开放麦',
      highlightTagEn: 'Open Mic',
    },
    {
      id: 'rev-4',
      author: 'Gary Pang',
      roleZh: '桌球球友',
      roleEn: 'Snooker Player',
      category: 'snooker',
      rating: 5,
      dateZh: '2 天前',
      dateEn: '2d ago',
      quoteZh: '球台平整顺滑，旁边高脚桌放啤酒边打边喝，很舒服很解压的深夜据点。',
      quoteEn: 'Precision-leveled slate tables with drink ledges right beside. Best late-night hangout.',
      verified: true,
      highlightTagZh: '霓虹桌球',
      highlightTagEn: 'Snooker',
    },
    {
      id: 'rev-5',
      author: "Dato' Ken & Team",
      roleZh: '25 人庆功包场',
      roleEn: '25-Pax Private Event',
      category: 'party',
      rating: 5,
      dateZh: '上周',
      dateEn: 'Last week',
      quoteZh: '订了自助餐盘和 4 箱酒，店长安排得很周到。美女 PR 团队帮我们打点斟酒，全公司好评！',
      quoteEn: 'Hot catering trays and 4 cartons of beer handled seamlessly. PR team kept everyone entertained.',
      verified: true,
      highlightTagZh: '自助包场',
      highlightTagEn: 'Buffet Event',
    },
    {
      id: 'rev-6',
      author: 'Kelvin L.',
      roleZh: '周末常客',
      roleEn: 'Weekend Regular',
      category: 'vip-pr',
      rating: 5,
      dateZh: '昨天',
      dateEn: 'Yesterday',
      quoteZh: 'PR 小姐姐不仅漂亮而且幽默，合唱也超级好听！来 Wonderful 9 必选 PR 卡座！',
      quoteEn: 'Gorgeous, funny PR hostesses with amazing duet voices. Must-book VIP table!',
      verified: true,
      highlightTagZh: '氛围担当',
      highlightTagEn: 'Electric Vibe',
    },
    {
      id: 'rev-7',
      author: 'Sam & Brothers',
      roleZh: '深夜聚会',
      roleEn: 'Match Night',
      category: 'beer',
      rating: 5,
      dateZh: '3 天前',
      dateEn: '3d ago',
      quoteZh: '营业到凌晨 2 点不赶人。Carlsberg 顺喉，下酒小吃很赞，服务员很热情。',
      quoteEn: 'Open till 2 AM with zero rush. Smooth Carlsberg, great snacks, welcoming staff.',
      verified: true,
      highlightTagZh: '营业至 2AM',
      highlightTagEn: 'Till 2 AM',
    },
    {
      id: 'rev-8',
      author: 'Rachel Khor',
      roleZh: '闺蜜聚会',
      roleEn: 'Ladies Night',
      category: 'karaoke',
      rating: 5,
      dateZh: '上周末',
      dateEn: 'Last weekend',
      quoteZh: '灯光很有高级感，拍照非常出片，调酒和啤酒都很好入口！',
      quoteEn: 'Upscale warm lighting, super photogenic, and crisp drinks!',
      verified: true,
      highlightTagZh: '高级氛围',
      highlightTagEn: 'Warm Vibe',
    },
  ],
};

interface SiteDataContextType {
  data: CMSData;
  lang: 'zh' | 'en';
  setLang: (lang: 'zh' | 'en') => void;
  selectedZone: ExperienceCategory | 'dining';
  setSelectedZone: (zone: ExperienceCategory | 'dining') => void;
  selectedDrink: SelectedDrinkChoice | null;
  setSelectedDrink: (drink: SelectedDrinkChoice | null) => void;
  selectedEventId: string | null;
  setSelectedEventId: (eventId: string | null) => void;
  selectEventBooking: (evt: SpecialEvent) => void;
  tableTab: TabItem[];
  tabTotalRM: number;
  tabCount: number;
  addToTab: (drink: DrinkPackage, tierKey: 'bucket1' | 'bucket2' | 'carton') => void;
  updateTabQty: (key: string, delta: number) => void;
  clearTab: () => void;
  selectBookingPreset: (zone?: ExperienceCategory | 'dining', drink?: SelectedDrinkChoice) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isAdminUnlocked: boolean;
  adminPinLength: number;
  unlockAdmin: (passcode: string) => boolean;
  lockAdmin: () => void;
  changePasscode: (currentPin: string, newPin: string) => boolean;
  updateDrink: (id: string, updated: Partial<DrinkPackage>) => void;
  addDrink: (newDrink: Omit<DrinkPackage, 'id'>) => void;
  deleteDrink: (id: string) => void;
  reorderDrink: (id: string, direction: 'up' | 'down') => void;
  addEvent: (evt: Omit<SpecialEvent, 'id'>) => void;
  updateEvent: (id: string, updated: Partial<SpecialEvent>) => void;
  deleteEvent: (id: string) => void;
  updateExperience: (id: string, updated: Partial<BentoExperience>) => void;
  updateGalleryItem: (id: string, updated: Partial<GalleryItem>) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  updateTestimonial: (id: string, updated: Partial<TestimonialHighlight>) => void;
  addTestimonial: (newTestimonial: Omit<TestimonialHighlight, 'id'>) => void;
  deleteTestimonial: (id: string) => void;
  updateAsset: (key: keyof SiteAssets, url: string) => void;
  updateHeroFraming: (updated: Partial<HeroFraming>) => void;
  updatePromoBanner: (zh: string, en: string) => void;
  updateVenueSettings: (updated: Partial<VenueSettings>) => void;
  importCMSData: (rawJson: string) => boolean;
  resetToDefaults: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SiteDataContext = createContext<SiteDataContextType | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [adminPin, setAdminPin] = useState<string>(() => {
    try {
      return localStorage.getItem(PIN_STORAGE_KEY) || DEFAULT_PIN;
    } catch {
      return DEFAULT_PIN;
    }
  });

  const [data, setData] = useState<CMSData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const LEGACY_URL_MAP: Record<string, string> = {
          '/images/beer-tiger.jpg': 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq',
          '/images/beer-carlsberg.jpg': 'https://lh3.googleusercontent.com/d/1z2h6X4VVLL3gzO8g54yRx6eL4950r48H',
          '/images/beer-heineken.jpg': 'https://lh3.googleusercontent.com/d/1Fx3kww_IZocSMbVqmIK4zc6s98mJ-f1B',
          '/images/beer-guinness.jpg': 'https://lh3.googleusercontent.com/d/1lZiHf--B1_yil2TFh0I2zo5j2nojTgag',
          '/images/event-christmas-2026.jpg': 'https://lh3.googleusercontent.com/d/1536Usso5EilHwnHyqnq3EIBNzo59o_qx',
          '/images/event-nye-2027.jpg': 'https://lh3.googleusercontent.com/d/1V4BEY-M2CcHFeeWDoVJ-457z1nexoF36',
        };
        const upgradeUrl = (url?: string) => (url && LEGACY_URL_MAP[url]) || url;

        const hydratedDrinks: DrinkPackage[] = Array.isArray(parsed.drinks)
          ? parsed.drinks.map((d: DrinkPackage) => ({
              ...d,
              image: upgradeUrl(d.image) || DEFAULT_DRINK_IMAGES[d.id] || 'https://lh3.googleusercontent.com/d/1zlUD3uKfENok_jv6ipIOxZ9SuHITSUsq',
            }))
          : DEFAULT_CMS_DATA.drinks;

        const hydratedEvents: SpecialEvent[] =
          Array.isArray(parsed.events) && parsed.events.length > 0
            ? parsed.events.map((e: SpecialEvent) => ({
                ...e,
                poster: upgradeUrl(e.poster) || e.poster,
              }))
            : DEFAULT_EVENTS;

        return {
          ...DEFAULT_CMS_DATA,
          ...parsed,
          drinks: hydratedDrinks,
          events: hydratedEvents,
          assets: { ...DEFAULT_CMS_DATA.assets, ...(parsed.assets || {}) },
          heroFraming: { ...DEFAULT_HERO_FRAMING, ...(parsed.heroFraming || {}) },
          venue: { ...DEFAULT_VENUE_SETTINGS, ...(parsed.venue || {}) },
          testimonials:
            Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
              ? parsed.testimonials
              : DEFAULT_CMS_DATA.testimonials,
        };
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_CMS_DATA;
  });

  const [selectedZone, setSelectedZone] = useState<ExperienceCategory | 'dining'>('vip-pr');
  const [selectedDrink, setSelectedDrink] = useState<SelectedDrinkChoice | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [tableTab, setTableTab] = useState<TabItem[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1') {
      setIsAdminOpen(true);
    }
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota exceeded
    }
  }, [data]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const tabTotalRM = useMemo(
    () => tableTab.reduce((sum, item) => sum + item.unitPriceNum * item.qty, 0),
    [tableTab]
  );

  const tabCount = useMemo(
    () => tableTab.reduce((sum, item) => sum + item.qty, 0),
    [tableTab]
  );

  const addToTab = (drink: DrinkPackage, tierKey: 'bucket1' | 'bucket2' | 'carton') => {
    if (drink.soldOut) return;
    const priceStr =
      tierKey === 'bucket1' ? drink.bucket1 : tierKey === 'bucket2' ? drink.bucket2 : drink.carton;
    if (!priceStr) return;

    const tierMap = {
      bucket1: { zh: '1 桶', en: '1 Bucket' },
      bucket2: { zh: '2 桶组合', en: '2 Buckets' },
      carton: { zh: '1 整箱', en: '1 Carton' },
    };

    const key = `${drink.id}__${tierKey}`;
    setTableTab((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          drinkId: drink.id,
          brand: drink.brand,
          tierKey,
          tierLabelZh: tierMap[tierKey].zh,
          tierLabelEn: tierMap[tierKey].en,
          unitPriceStr: priceStr,
          unitPriceNum: parsePriceRM(priceStr),
          qty: 1,
        },
      ];
    });

    setSelectedDrink({
      brand: drink.brand,
      tierLabelZh: tierMap[tierKey].zh,
      tierLabelEn: tierMap[tierKey].en,
      price: priceStr,
    });

    showToast(
      lang === 'zh'
        ? `+ ${drink.brand} ${tierMap[tierKey].zh} (${priceStr})`
        : `Added ${drink.brand} ${tierMap[tierKey].en} (${priceStr})`
    );
  };

  const updateTabQty = (key: string, delta: number) => {
    setTableTab((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const clearTab = () => {
    setTableTab([]);
    setSelectedDrink(null);
  };

  const selectBookingPreset = (
    zone?: ExperienceCategory | 'dining',
    drink?: SelectedDrinkChoice
  ) => {
    if (zone) setSelectedZone(zone);
    if (drink) setSelectedDrink(drink);
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectEventBooking = (evt: SpecialEvent) => {
    setSelectedEventId(evt.id);
    setSelectedZone('buffet');
    showToast(lang === 'zh' ? `已选活动：${evt.titleZh}` : `Event selected: ${evt.titleEn}`);
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const unlockAdmin = (passcode: string): boolean => {
    if (passcode.trim() === adminPin) {
      setIsAdminUnlocked(true);
      showToast(lang === 'zh' ? '已进入店长工作台' : 'Admin Studio Unlocked');
      return true;
    }
    return false;
  };

  const lockAdmin = () => {
    setIsAdminUnlocked(false);
    setIsAdminOpen(false);
  };

  const changePasscode = (currentPin: string, newPin: string): boolean => {
    if (currentPin.trim() !== adminPin) return false;
    const cleanNew = newPin.trim();
    if (!/^\d{4,8}$/.test(cleanNew)) return false;
    setAdminPin(cleanNew);
    try {
      localStorage.setItem(PIN_STORAGE_KEY, cleanNew);
    } catch {
      // ignore
    }
    showToast(lang === 'zh' ? '管理密码已更新' : 'Admin passcode updated');
    return true;
  };

  const updateDrink = (id: string, updated: Partial<DrinkPackage>) => {
    setData((prev) => ({
      ...prev,
      drinks: prev.drinks.map((d) => (d.id === id ? { ...d, ...updated } : d)),
    }));
  };

  const addDrink = (newDrink: Omit<DrinkPackage, 'id'>) => {
    const id = `drink-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      drinks: [...prev.drinks, { ...newDrink, id }],
    }));
    showToast(lang === 'zh' ? '已新增酒水' : 'Drink added');
  };

  const deleteDrink = (id: string) => {
    setData((prev) => ({
      ...prev,
      drinks: prev.drinks.filter((d) => d.id !== id),
    }));
    showToast(lang === 'zh' ? '已移除酒水' : 'Drink removed');
  };

  const reorderDrink = (id: string, direction: 'up' | 'down') => {
    setData((prev) => {
      const idx = prev.drinks.findIndex((d) => d.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.drinks.length) return prev;
      const next = [...prev.drinks];
      [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
      return { ...prev, drinks: next };
    });
  };

  const addEvent = (evt: Omit<SpecialEvent, 'id'>) => {
    const id = `evt-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      events: [{ ...evt, id }, ...(prev.events || [])],
    }));
    showToast(lang === 'zh' ? '已新增活动' : 'Event added');
  };

  const updateEvent = (id: string, updated: Partial<SpecialEvent>) => {
    setData((prev) => ({
      ...prev,
      events: (prev.events || []).map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }));
  };

  const deleteEvent = (id: string) => {
    setData((prev) => ({
      ...prev,
      events: (prev.events || []).filter((e) => e.id !== id),
    }));
    showToast(lang === 'zh' ? '已删除活动' : 'Event removed');
  };

  const updateExperience = (id: string, updated: Partial<BentoExperience>) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, ...updated } : exp
      ),
    }));
  };

  const updateGalleryItem = (id: string, updated: Partial<GalleryItem>) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === id ? { ...g, ...updated } : g)),
    }));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const id = `gal-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      gallery: [...prev.gallery, { ...item, id }],
    }));
    showToast(lang === 'zh' ? '已新增照片' : 'Photo added');
  };

  const deleteGalleryItem = (id: string) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
    showToast(lang === 'zh' ? '已移除照片' : 'Photo removed');
  };

  const updateTestimonial = (id: string, updated: Partial<TestimonialHighlight>) => {
    setData((prev) => ({
      ...prev,
      testimonials: (prev.testimonials || []).map((t) =>
        t.id === id ? { ...t, ...updated } : t
      ),
    }));
  };

  const addTestimonial = (newTestimonial: Omit<TestimonialHighlight, 'id'>) => {
    const id = `rev-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      testimonials: [{ ...newTestimonial, id }, ...(prev.testimonials || [])],
    }));
    showToast(lang === 'zh' ? '已新增好评' : 'Review added');
  };

  const deleteTestimonial = (id: string) => {
    setData((prev) => ({
      ...prev,
      testimonials: (prev.testimonials || []).filter((t) => t.id !== id),
    }));
    showToast(lang === 'zh' ? '已删除好评' : 'Review removed');
  };

  const updateAsset = (key: keyof SiteAssets, url: string) => {
    setData((prev) => ({
      ...prev,
      assets: { ...prev.assets, [key]: url },
    }));
    showToast(lang === 'zh' ? '图片已更新' : 'Asset updated');
  };

  const updateHeroFraming = (updated: Partial<HeroFraming>) => {
    setData((prev) => ({
      ...prev,
      heroFraming: { ...prev.heroFraming, ...updated },
    }));
  };

  const updatePromoBanner = (zh: string, en: string) => {
    setData((prev) => ({
      ...prev,
      promoBannerZh: zh,
      promoBannerEn: en,
    }));
  };

  const updateVenueSettings = (updated: Partial<VenueSettings>) => {
    setData((prev) => ({
      ...prev,
      venue: { ...prev.venue, ...updated },
    }));
  };

  const importCMSData = (rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.drinks)) {
        return false;
      }
      setData({
        ...DEFAULT_CMS_DATA,
        ...parsed,
        events:
          Array.isArray(parsed.events) && parsed.events.length > 0
            ? parsed.events
            : DEFAULT_EVENTS,
        assets: { ...DEFAULT_CMS_DATA.assets, ...(parsed.assets || {}) },
        heroFraming: { ...DEFAULT_HERO_FRAMING, ...(parsed.heroFraming || {}) },
        venue: { ...DEFAULT_VENUE_SETTINGS, ...(parsed.venue || {}) },
      });
      showToast(lang === 'zh' ? '已导入备份配置' : 'Backup imported');
      return true;
    } catch {
      return false;
    }
  };

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_CMS_DATA);
    showToast(lang === 'zh' ? '已恢复默认配置' : 'Reset to defaults');
  };

  return (
    <SiteDataContext.Provider
      value={{
        data,
        lang,
        setLang,
        selectedZone,
        setSelectedZone,
        selectedDrink,
        setSelectedDrink,
        selectedEventId,
        setSelectedEventId,
        selectEventBooking,
        tableTab,
        tabTotalRM,
        tabCount,
        addToTab,
        updateTabQty,
        clearTab,
        selectBookingPreset,
        isAdminOpen,
        setIsAdminOpen,
        isAdminUnlocked,
        adminPinLength: adminPin.length,
        unlockAdmin,
        lockAdmin,
        changePasscode,
        updateDrink,
        addDrink,
        deleteDrink,
        reorderDrink,
        addEvent,
        updateEvent,
        deleteEvent,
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
        toastMessage,
        showToast,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
};
