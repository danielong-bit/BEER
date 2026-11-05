import React, { createContext, useContext, useState, useEffect } from 'react';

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
  liquidColor: string;
  foamColor: string;
  taglineZh: string;
  taglineEn: string;
  noteZh: string;
  noteEn: string;
  featured?: boolean;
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

export interface CMSData {
  drinks: DrinkPackage[];
  experiences: BentoExperience[];
  gallery: GalleryItem[];
  testimonials: TestimonialHighlight[];
  assets: SiteAssets;
  promoBannerZh: string;
  promoBannerEn: string;
}

export interface SelectedDrinkChoice {
  brand: string;
  tierLabelZh: string;
  tierLabelEn: string;
  price: string;
}

const STORAGE_KEY = 'wonderful9_cms_v1';

export const DEFAULT_CMS_DATA: CMSData = {
  promoBannerZh: '今晚欢聚特惠 · 预订 VIP 美女 PR 桌位或双桶啤酒组合即享优先留座',
  promoBannerEn:
    'Tonight at Wonderful 9 · Priority table seating with VIP PR Hostess or 2-Bucket Beer Combo bookings',
  assets: {
    logo: '/images/wonderful-9-logo.png',
    heroMain: '/images/wonderful-9-storefront.png',
    heroInset: '/images/open-mic-singer.png',
    groupBuffet: '/images/buffet-pr-event.png',
    visitStorefront: '/images/wonderful-9-storefront.png',
  },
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
      liquidColor: '#E5A93C',
      foamColor: '#FAF3E6',
      taglineZh: '经典亚洲金奖拉格 · 冰爽利落',
      taglineEn: 'Classic Tropical Golden Lager · Crisp & Ice-Cold',
      noteZh: '麦香浓郁、气泡充沛，全场聚会破冰首选。',
      noteEn: 'Bold malt backbone with brisk carbonation—the undisputed table starter.',
      featured: true,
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
      liquidColor: '#D99B26',
      foamColor: '#FBF6EC',
      taglineZh: '丹麦传承皮尔森 · 顺滑回甘',
      taglineEn: 'Danish Heritage Pilsner · Balanced & Smooth',
      noteZh: '酒花香气优雅，适合边打桌球边畅饮整晚。',
      noteEn: 'Balanced hop aroma with a clean finish for long snooker frames.',
      featured: false,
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
      liquidColor: '#F0B43A',
      foamColor: '#FFFDF9',
      taglineZh: '全麦芽酿造 · 清冽果香微苦',
      taglineEn: 'Pure Malt Lager · Crisp A-Yeast Notes',
      noteZh: '标志性微苦回味，VIP PR 派对桌位人气之选。',
      noteEn: 'Signature crisp bitterness favored at our VIP PR party tables.',
      featured: false,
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
      liquidColor: '#1B110C',
      foamColor: '#E8D5B7',
      taglineZh: '深焙黑麦世涛 · 绵密醇厚',
      taglineEn: 'Roasted Dark Barley Stout · Velvety & Rich',
      noteZh: '烘焙咖啡与黑巧风味，绵密奶泡层次深邃。',
      noteEn: 'Roasted espresso and dark chocolate notes beneath a dense creamy head.',
      featured: false,
    },
  ],
  experiences: [
    {
      id: 'exp-pr',
      index: '01.',
      category: 'vip-pr',
      span: 'wide',
      image: '/images/custom-image.jpg.png',
      kickerZh: 'VIP HOSTESS · 美女 PR 派对陪侍',
      kickerEn: 'VIP HOSTESS · PR PARTY COMPANIONSHIP',
      titleZh: '美女 PR 驻场，把气氛推到最高点。',
      titleEn: 'Lively PR hostesses to keep your table electric.',
      bodyZh:
        '无论是兄弟聚会、商务应酬还是生日狂欢，我们热情健谈的美女 PR 团队随时为您斟酒祝酒、摇骰子互动、合唱情歌，让整桌宾客尽兴而归。',
      bodyEn:
        'Whether hosting clients, celebrating a birthday, or gathering with friends, our charismatic PR hostesses bring effortless energy—pouring rounds, playing dice games, and singing duets.',
      highlightsZh: ['互动摇骰与祝酒破冰', '开放麦合唱与点歌互动', '专属卡座管家式服务'],
      highlightsEn: ['Interactive dice games & toasting', 'Karaoke duet requests', 'Dedicated VIP table hospitality'],
      ctaZh: '预订美女 PR 桌位',
      ctaEn: 'Book VIP PR Table',
    },
    {
      id: 'exp-karaoke',
      index: '02.',
      category: 'karaoke',
      span: 'narrow',
      image: '/images/open-hours-snooker.png',
      kickerZh: 'OPEN MIC · 开放麦巨幕唱 K',
      kickerEn: 'OPEN MIC · LIVE STAGE KARAOKE',
      titleZh: '拿起麦克风，今晚全场听你唱。',
      titleEn: 'Take the mic—the big screen is yours.',
      bodyZh:
        '高清巨幕、专业级无线麦克风与演唱会级混响调音。华语流行、粤语金曲、英文摇滚一应俱全，随时点歌上台。',
      bodyEn:
        'Concert-grade wireless microphones, pro vocal reverb, and a giant stage screen stocked with Mandopop, Cantopop, and English anthems.',
      highlightsZh: ['中英粤万首曲库实时更新', '舞台级无线双麦与环绕音响'],
      highlightsEn: ['Updated Mandopop, Cantopop & English hits', 'Pro wireless dual mics & stage sound'],
      ctaZh: '预订唱 K 桌位',
      ctaEn: 'Reserve Karaoke Spot',
    },
    {
      id: 'exp-snooker',
      index: '03.',
      category: 'snooker',
      span: 'narrow',
      image: '/images/open-mic-singer.png',
      kickerZh: 'SNOOKER CLUB · 霓虹桌球竞技',
      kickerEn: 'SNOOKER CLUB · NEON TABLE FRAMES',
      titleZh: '冰啤配桌球，随时开一局。',
      titleEn: 'Rack up a frame right beside your cold beer.',
      bodyZh:
        '专业级顺滑台呢与精准球杆维护，在暖调霓虹灯光下与好友切磋球技，让聚会不止停留在酒杯之间。',
      bodyEn:
        'Precision-leveled slate tables under atmospheric neon lighting. Challenge your crew to a friendly match while your beer bucket stays frosty.',
      highlightsZh: ['专业级比赛台呢与球杆', '球台旁即设畅饮高脚桌'],
      highlightsEn: ['Tournament-grade felt & cues', 'Drink ledges right beside the table'],
      ctaZh: '预订桌球台位',
      ctaEn: 'Reserve Snooker Table',
    },
    {
      id: 'exp-buffet',
      index: '04.',
      category: 'buffet',
      span: 'wide',
      image: '/images/buffet-pr-event.png',
      kickerZh: 'GROUP NIGHTS · 自助盛宴与包场派对',
      kickerEn: 'GROUP NIGHTS · BUFFET & PRIVATE EVENTS',
      titleZh: '生日、庆功或整场包下？一站式替你搞定。',
      titleEn: 'Birthdays, company nights & custom hot buffets.',
      bodyZh:
        '支持 10 至 80+ 人大型聚会预订。我们提供定制热食自助餐盘、多箱啤酒特惠套餐、美女 PR 团队排阵及专属音响舞台使用。',
      bodyEn:
        'Tailored arrangements for 10 to 80+ guests featuring hot catering buffet trays, multi-carton beer bundles, PR hostess lineups, and full stage access.',
      highlightsZh: ['定制热食自助餐与宵夜小食', '多桶/整箱啤酒组合特惠', '生日布置与专属舞台致词'],
      highlightsEn: ['Custom hot buffet & late-night bites', 'Bulk beer carton group pricing', 'Birthday setup & stage mic access'],
      ctaZh: '咨询包场与自助餐',
      ctaEn: 'Plan a Group Night',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      image: '/images/custom-image.jpg.png',
      titleZh: '深夜满座 · 欢聚现场',
      titleEn: 'Late-Night Energy · Full House',
      captionZh: 'Metro Prima 越夜越热闹的聚会据点，美酒与欢笑交织至凌晨两点。',
      captionEn: 'Metro Prima’s go-to late-night gathering spot, buzzing with clinking glasses until 2:00 AM.',
      span: 'tall',
    },
    {
      id: 'gal-2',
      image: '/images/open-hours-snooker.png',
      titleZh: '开放麦舞台 · 实力开唱',
      titleEn: 'Open Mic Stage · Live Vocals',
      captionZh: '巨幕歌词与现场欢呼，每位客人都能成为今晚的主角。',
      captionEn: 'Step up to the big screen with live crowd energy and concert acoustics.',
      span: 'standard',
    },
    {
      id: 'gal-3',
      image: '/images/open-mic-singer.png',
      titleZh: '霓虹球台 · 绅士对决',
      titleEn: 'Neon Snooker · Friendly Rivalry',
      captionZh: '灯光聚焦台面，喝一口冰镇啤酒，打一杆漂亮走位。',
      captionEn: 'Focused table lighting for crisp breaks and cold drinks between frames.',
      span: 'standard',
    },
  ],
  testimonials: [
    {
      id: 'rev-1',
      author: 'Ah Wei (Kepong)',
      roleZh: 'VIP 卡座周五常客',
      roleEn: 'Friday VIP Table Regular',
      category: 'vip-pr',
      rating: 5,
      dateZh: '上周五来店',
      dateEn: 'Visited last Friday',
      quoteZh: '带客户过来开 2 桶 Tiger，店里美女 PR 真的很会热场，摇骰子祝酒都很放得开，客户玩得很尽兴，直接存酒下周再来！',
      quoteEn: 'Brought clients for 2 buckets of Tiger. The PR hostesses were incredibly friendly and fun with dice games. Clients loved it and we already booked next week!',
      verified: true,
      highlightTagZh: '美女 PR 极富亲和力',
      highlightTagEn: 'Energetic PR Hostesses',
    },
    {
      id: 'rev-2',
      author: 'Marcus Tan',
      roleZh: '生啤重度爱好者',
      roleEn: 'Craft & Draft Enthusiast',
      category: 'beer',
      rating: 5,
      dateZh: '4 天前',
      dateEn: '4 days ago',
      quoteZh: '啤酒真的够冰！杯子全都是冰镇过的，RM108 一桶在甲洞算性价比天花板，续冰块也特别快，坐到凌晨一点半舍不得走。',
      quoteEn: 'Beer is genuinely frosty cold! Frosted mugs every round. RM108 per bucket is unbeatable value in Kepong, and ice refills are lightning fast.',
      verified: true,
      highlightTagZh: '冰啤极爽 · 续冰迅速',
      highlightTagEn: 'Super Frosted Buckets',
    },
    {
      id: 'rev-3',
      author: 'Jessie & Girls Crew',
      roleZh: '开放麦 K 歌达人',
      roleEn: 'Open Mic Karaoke Queen',
      category: 'karaoke',
      rating: 5,
      dateZh: '周六聚会',
      dateEn: 'Saturday Night Out',
      quoteZh: '开放麦音响出乎意料的好！无线双麦混响特别舒服，唱华语情歌现场还会一起跟着大合唱，氛围比关在包厢热烈多了！',
      quoteEn: 'The open-mic acoustic system is top tier! Dual pro mics have great reverb. The whole room sang along during Cantopop hits—way more fun than closed KTV rooms!',
      verified: true,
      highlightTagZh: '巨幕双麦音效震撼',
      highlightTagEn: 'Concert Stage Acoustics',
    },
    {
      id: 'rev-4',
      author: 'Gary Pang',
      roleZh: '甲洞桌球球友',
      roleEn: 'Snooker Club Enthusiast',
      category: 'snooker',
      rating: 5,
      dateZh: '前天深夜',
      dateEn: 'Late night 2 days ago',
      quoteZh: '球台平整顺滑，皮头和球杆保养得很到位。旁边高脚桌放啤酒边打边喝，很舒服很解压的深夜据点。',
      quoteEn: 'Slate tables are precision leveled and felt is super smooth. High tables right beside to place cold beers while playing frames. Perfect late night hangout.',
      verified: true,
      highlightTagZh: '专业级平整球台',
      highlightTagEn: 'Precision Slate Tables',
    },
    {
      id: 'rev-5',
      author: 'Dato\' Ken & Team',
      roleZh: '25人公司庆功包场',
      roleEn: 'Company 25-Pax Celebration',
      category: 'party',
      rating: 5,
      dateZh: '上周包场',
      dateEn: 'Private Event Last Week',
      quoteZh: '订了自助餐盘和 4 箱酒，店长安排得很周到。美女 PR 团队帮我们打点斟酒，同事们抢着唱歌打球，全公司好评！',
      quoteEn: 'Ordered catering buffet trays and 4 cartons of beer. Floor manager handled everything flawlessly. PR team took great care of our table toasts.',
      verified: true,
      highlightTagZh: '一站式热食与酒水包场',
      highlightTagEn: 'Flawless Event Service',
    },
    {
      id: 'rev-6',
      author: 'Kelvin L.',
      roleZh: '周末聚会常客',
      roleEn: 'Weekend Regular',
      category: 'vip-pr',
      rating: 5,
      dateZh: '昨天来店',
      dateEn: 'Visited yesterday',
      quoteZh: 'PR 小姐姐不仅漂亮而且幽默，会主动帮我们热场破冰，合唱也超级好听！来 Wonderful 9 必选 PR 卡座！',
      quoteEn: 'The PR hostesses are gorgeous, funny, and great at keeping everyone engaged. Beautiful voices for duets too. A must-book at Wonderful 9!',
      verified: true,
      highlightTagZh: '全场氛围担当',
      highlightTagEn: 'Electric Social Vibe',
    },
    {
      id: 'rev-7',
      author: 'Sam & Brothers',
      roleZh: '深夜球赛聚会',
      roleEn: 'Late-Night Match Night',
      category: 'beer',
      rating: 5,
      dateZh: '3 天前',
      dateEn: '3 days ago',
      quoteZh: '几兄弟每次聚会都选这里，营业到凌晨 2 点不赶人。Carlsberg 顺喉，下酒小吃很赞，服务员态度很热情。',
      quoteEn: 'Always our default spot with the brothers. Open till 2 AM with no rush. Smooth Carlsberg, tasty snacks, and truly welcoming staff.',
      verified: true,
      highlightTagZh: '开到凌晨两点超自由',
      highlightTagEn: 'Open Till 2 AM Daily',
    },
    {
      id: 'rev-8',
      author: 'Rachel Khor',
      roleZh: '闺蜜聚会',
      roleEn: 'Ladies Night Out',
      category: 'karaoke',
      rating: 5,
      dateZh: '上周末',
      dateEn: 'Last weekend',
      quoteZh: '灯光很有高级感，完全不会杂乱。拍照非常出片，调酒和啤酒都很好入口，已经推荐给好几个姐妹了！',
      quoteEn: 'Atmospheric warm lighting that feels upscale, not messy. Great aesthetics for photos, crisp drinks, and high-energy music. Highly recommended!',
      verified: true,
      highlightTagZh: '暖调灯光出片高贵',
      highlightTagEn: 'Warm Nightlife Aesthetics',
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
  selectBookingPreset: (zone?: ExperienceCategory | 'dining', drink?: SelectedDrinkChoice) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isAdminUnlocked: boolean;
  unlockAdmin: (passcode: string) => boolean;
  lockAdmin: () => void;
  updateDrink: (id: string, updated: Partial<DrinkPackage>) => void;
  addDrink: (newDrink: Omit<DrinkPackage, 'id'>) => void;
  deleteDrink: (id: string) => void;
  updateExperience: (id: string, updated: Partial<BentoExperience>) => void;
  updateGalleryItem: (id: string, updated: Partial<GalleryItem>) => void;
  updateTestimonial: (id: string, updated: Partial<TestimonialHighlight>) => void;
  addTestimonial: (newTestimonial: Omit<TestimonialHighlight, 'id'>) => void;
  deleteTestimonial: (id: string) => void;
  updateAsset: (key: keyof SiteAssets, url: string) => void;
  updatePromoBanner: (zh: string, en: string) => void;
  resetToDefaults: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SiteDataContext = createContext<SiteDataContextType | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [data, setData] = useState<CMSData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CMS_DATA,
          ...parsed,
          assets: { ...DEFAULT_CMS_DATA.assets, ...(parsed.assets || {}) },
          testimonials: Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
            ? parsed.testimonials
            : DEFAULT_CMS_DATA.testimonials,
        };
      }
    } catch {
      // Fallback to defaults if corrupted
    }
    return DEFAULT_CMS_DATA;
  });

  const [selectedZone, setSelectedZone] = useState<ExperienceCategory | 'dining'>('vip-pr');
  const [selectedDrink, setSelectedDrink] = useState<SelectedDrinkChoice | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Handle storage quota gracefully
    }
  }, [data]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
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

  const unlockAdmin = (passcode: string): boolean => {
    if (passcode.trim() === '8888' || passcode.trim().toLowerCase() === 'wonderful9') {
      setIsAdminUnlocked(true);
      showToast(lang === 'zh' ? '已解锁店长工作台' : 'Admin Studio Unlocked');
      return true;
    }
    return false;
  };

  const lockAdmin = () => {
    setIsAdminUnlocked(false);
    setIsAdminOpen(false);
  };

  const updateDrink = (id: string, updated: Partial<DrinkPackage>) => {
    setData((prev) => ({
      ...prev,
      drinks: prev.drinks.map((d) => (d.id === id ? { ...d, ...updated } : d)),
    }));
    showToast(lang === 'zh' ? '酒水价格与信息已更新' : 'Drink package updated');
  };

  const addDrink = (newDrink: Omit<DrinkPackage, 'id'>) => {
    const id = `drink-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      drinks: [...prev.drinks, { ...newDrink, id }],
    }));
    showToast(lang === 'zh' ? '已新增酒水品牌' : 'New beer brand added');
  };

  const deleteDrink = (id: string) => {
    setData((prev) => ({
      ...prev,
      drinks: prev.drinks.filter((d) => d.id !== id),
    }));
    showToast(lang === 'zh' ? '已移除该酒水条目' : 'Drink entry removed');
  };

  const updateExperience = (id: string, updated: Partial<BentoExperience>) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, ...updated } : exp
      ),
    }));
    showToast(lang === 'zh' ? '娱乐板块内容已保存' : 'Experience card updated');
  };

  const updateGalleryItem = (id: string, updated: Partial<GalleryItem>) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === id ? { ...g, ...updated } : g)),
    }));
    showToast(lang === 'zh' ? '相册图片与说明已更新' : 'Gallery item updated');
  };

  const updateTestimonial = (id: string, updated: Partial<TestimonialHighlight>) => {
    setData((prev) => ({
      ...prev,
      testimonials: (prev.testimonials || []).map((t) =>
        t.id === id ? { ...t, ...updated } : t
      ),
    }));
    showToast(lang === 'zh' ? '客户评价与高光已更新' : 'Testimonial updated');
  };

  const addTestimonial = (newTestimonial: Omit<TestimonialHighlight, 'id'>) => {
    const id = `rev-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      testimonials: [{ ...newTestimonial, id }, ...(prev.testimonials || [])],
    }));
    showToast(lang === 'zh' ? '已新增好评高光' : 'New testimonial added');
  };

  const deleteTestimonial = (id: string) => {
    setData((prev) => ({
      ...prev,
      testimonials: (prev.testimonials || []).filter((t) => t.id !== id),
    }));
    showToast(lang === 'zh' ? '已移除该评价' : 'Testimonial removed');
  };

  const updateAsset = (key: keyof SiteAssets, url: string) => {
    setData((prev) => ({
      ...prev,
      assets: { ...prev.assets, [key]: url },
    }));
    showToast(lang === 'zh' ? '主视觉图片已替换' : 'Visual asset updated');
  };

  const updatePromoBanner = (zh: string, en: string) => {
    setData((prev) => ({
      ...prev,
      promoBannerZh: zh,
      promoBannerEn: en,
    }));
    showToast(lang === 'zh' ? '顶部推广语已更新' : 'Promo banner updated');
  };

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_CMS_DATA);
    showToast(lang === 'zh' ? '已恢复默认价格与图片配置' : 'Reset to factory defaults');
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
        selectBookingPreset,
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
