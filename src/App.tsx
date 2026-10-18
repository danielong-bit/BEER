import React, { useState, useEffect, useMemo } from 'react';

const PHONE_DISPLAY = '+60 19-954 3513';
const PHONE_INT = '+60199543513';
const EMAIL = 'wonderful9cafe@gmail.com';
const MAPS_URL =
  'https://www.google.com/maps/place/Wonderful+9+Restaurant+%26+Cafe/@3.2158354,101.6368203,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc47c2f6f36f4d:0x526663429a47b53!8m2!3d3.2158354!4d101.6394006!16s%2Fg%2F11ycdkp3qf?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D';
const WHATSAPP_URL = 'https://wa.me/60199543513';

interface DrinkItem {
  brand: string;
  bucket: string;
  combo: string;
  carton: string | null;
}

const DRINKS_MENU: DrinkItem[] = [
  { brand: 'Tiger', bucket: 'RM108', combo: 'RM210', carton: 'RM410' },
  { brand: 'Carlsberg', bucket: 'RM108', combo: 'RM210', carton: 'RM410' },
  { brand: 'Heineken', bucket: 'RM128', combo: 'RM256', carton: null },
  { brand: 'Guinness', bucket: 'RM128', combo: 'RM256', carton: null },
];

const EXPERIENCE_IMAGES = [
  {
    src: '/images/open-hours-snooker.png',
    altZh: 'Wonderful 9 店内客人在大屏幕前唱歌',
    altEn: 'Guests singing karaoke in front of the large screen at Wonderful 9',
  },
  {
    src: '/images/open-mic-singer.png',
    altZh: 'Wonderful 9 霓虹灯下的桌球台',
    altEn: 'Snooker table under neon lighting at Wonderful 9',
  },
  {
    src: '/images/custom-image.jpg.png',
    altZh: 'Wonderful 9 晚间聚会气氛',
    altEn: 'A busy late-night gathering inside Wonderful 9',
  },
];

const CONTENT = {
  zh: {
    nav: [
      ['体验', '#experience'],
      ['菜单', '#menu'],
      ['相册', '#gallery'],
      ['位置', '#visit'],
    ] as [string, string][],
    book: '预订桌位',
    eyebrow: 'KEPONG · KUALA LUMPUR',
    heroLine1: '今晚，',
    heroLine2: '玩到尽兴。',
    heroBody: '吃饭、唱歌、打桌球。Wonderful 9 是你在 Metro Prima 聚会到深夜的地方。',
    whatsapp: 'WhatsApp 预订',
    directions: '查看路线',
    openNow: '营业中 · 至凌晨 2:00',
    closedNow: '下午 3:30 开始营业',
    openDaily: '每日营业 · 下午 3:30 – 凌晨 2:00',
    featureLabel: '一个晚上，三种玩法',
    featureTitle: '先吃饭，再把今晚唱完。',
    featureBody:
      '这里不是匆匆吃完就走的地方。约上朋友，点些吃的，拿起麦克风，再来一局桌球。',
    experiences: [
      {
        kicker: 'KARAOKE',
        title: '开放麦 · 欢迎上台',
        body: '大屏幕、现场麦克风和轻松气氛。想唱就唱，今晚的主角可以是你。',
      },
      {
        kicker: 'SNOOKER',
        title: '来一局桌球',
        body: '边聊边玩，让聚会不只停在餐桌。',
      },
      {
        kicker: 'LATE NIGHT',
        title: '聚到凌晨',
        body: '每天营业至凌晨 2 点，适合朋友聚会和庆祝。',
      },
    ],
    menuLabel: '饮品菜单',
    menuTitle: '为整桌准备，分享更划算。',
    menuBody:
      '桶装、双桶组合或整箱选择。价格来自店内现有菜单，供应情况请在预订时确认。',
    brand: '品牌',
    bucket: '1 桶',
    combo: '2 桶',
    carton: '1 箱',
    unavailable: '—',
    menuNote: '* 价格与供应可能调整；请向店员确认当天菜单。',
    foodKicker: 'GROUP NIGHTS',
    foodTitle: '聚会、生日或包场？',
    foodBody:
      '需要自助餐或多人桌位，可直接 WhatsApp 告诉我们人数和日期，我们会回复安排。',
    planNight: '咨询聚会安排',
    galleryLabel: '店内实景',
    galleryTitle: '真正的 Wonderful 9 夜晚。',
    galleryBody:
      '暖黄入口、霓虹灯、麦克风和桌球桌——照片都来自店内真实空间。',
    reserveLabel: '快速预订',
    reserveTitle: '把位子留给你们。',
    reserveBody:
      '填写后会打开 WhatsApp。店员回复确认后，预订才正式成立。',
    fields: {
      name: '姓名',
      phone: '联系电话',
      party: '人数',
      date: '日期',
      time: '时间',
      note: '备注（可选）',
    },
    placeholders: {
      name: '怎么称呼你？',
      phone: '例如 012-345 6789',
      note: '生日、座位需求或其他安排',
    },
    guests: '位',
    sendBooking: '发送 WhatsApp 预订',
    formNote: '不会在线收取付款；最终安排以店员回复为准。',
    visitLabel: '来找我们',
    visitTitle: '就在 Metro Prima，Kepong。',
    hours: '营业时间',
    everyDay: '星期一至星期日',
    address: '地址',
    call: '致电',
    email: '电邮',
    openMaps: '在 Google 地图打开',
    footerLine: '吃 · 唱 · 聚到凌晨',
    mobileCall: '电话',
    mobileBook: 'WhatsApp 预订',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
  },
  en: {
    nav: [
      ['Experience', '#experience'],
      ['Menu', '#menu'],
      ['Gallery', '#gallery'],
      ['Visit', '#visit'],
    ] as [string, string][],
    book: 'Book a table',
    eyebrow: 'KEPONG · KUALA LUMPUR',
    heroLine1: 'Make tonight',
    heroLine2: 'wonderful.',
    heroBody:
      'Dinner, karaoke and snooker under one roof. Your late-night gathering place in Metro Prima, Kepong.',
    whatsapp: 'Book on WhatsApp',
    directions: 'Get directions',
    openNow: 'Open now · until 2:00 AM',
    closedNow: 'Opens at 3:30 PM',
    openDaily: 'Open daily · 3:30 PM – 2:00 AM',
    featureLabel: 'ONE NIGHT, THREE WAYS TO PLAY',
    featureTitle: 'Come for dinner. Stay for the song.',
    featureBody:
      'Wonderful 9 is made for unhurried nights: share a table, take the microphone, then settle the score over snooker.',
    experiences: [
      {
        kicker: 'KARAOKE',
        title: 'The mic is open',
        body: 'A big screen, live microphones and a relaxed room. Step up whenever the song feels right.',
      },
      {
        kicker: 'SNOOKER',
        title: 'Play another frame',
        body: 'More than a table for dinner—there is always room for a friendly match.',
      },
      {
        kicker: 'LATE NIGHT',
        title: 'Stay until late',
        body: 'Open until 2:00 AM every day for catch-ups, celebrations and spontaneous nights out.',
      },
    ],
    menuLabel: 'DRINKS MENU',
    menuTitle: 'Made for the whole table.',
    menuBody:
      'Choose a bucket, a two-bucket combo or a full carton. Prices reflect the current in-store menu; confirm availability when booking.',
    brand: 'Brand',
    bucket: '1 bucket',
    combo: '2 buckets',
    carton: '1 carton',
    unavailable: '—',
    menuNote: '* Prices and availability may change. Please confirm with our team.',
    foodKicker: 'GROUP NIGHTS',
    foodTitle: 'Planning a birthday or group night?',
    foodBody:
      'Ask us about buffet arrangements and group tables. Send your date and party size on WhatsApp and our team will help plan it.',
    planNight: 'Plan a group night',
    galleryLabel: 'INSIDE WONDERFUL 9',
    galleryTitle: 'This is what a Wonderful night looks like.',
    galleryBody:
      'A warm entrance, neon-lit tables, an open microphone and a snooker table—all photographed inside the real venue.',
    reserveLabel: 'QUICK BOOKING',
    reserveTitle: 'Save a table for your people.',
    reserveBody:
      'Complete the form and we will open WhatsApp with your details. Your booking is confirmed when our team replies.',
    fields: {
      name: 'Name',
      phone: 'Phone number',
      party: 'Party size',
      date: 'Date',
      time: 'Time',
      note: 'Notes (optional)',
    },
    placeholders: {
      name: 'What should we call you?',
      phone: 'e.g. 012-345 6789',
      note: 'Birthday, seating needs or another request',
    },
    guests: 'guests',
    sendBooking: 'Send booking on WhatsApp',
    formNote:
      'No payment is collected here. Final arrangements are confirmed by our team.',
    visitLabel: 'FIND US',
    visitTitle: 'Right in Metro Prima, Kepong.',
    hours: 'Opening hours',
    everyDay: 'Monday to Sunday',
    address: 'Address',
    call: 'Call',
    email: 'Email',
    openMaps: 'Open in Google Maps',
    footerLine: 'Eat · sing · stay late',
    mobileCall: 'Call',
    mobileBook: 'Book on WhatsApp',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
};

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-1-1.3 2a14 14 0 0 1-9.7-9.7L8 7 7 3Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
      <path d="M8.5 11.5h7" />
    </svg>
  );
}

function MenuToggleIcon({ className, open }: { className?: string; open: boolean }) {
  return open ? (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function App() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  const k = CONTENT[lang];
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  }, [lang]);

  useEffect(() => {
    const checkOpenStatus = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kuala_Lumpur',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).formatToParts(new Date());

        const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
        const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
        const totalMinutes = hour * 60 + minute;

        // Open 15:30 (930m) to 02:00 (120m)
        setIsOpenNow(totalMinutes >= 930 || totalMinutes < 120);
      } catch {
        setIsOpenNow(null);
      }
    };

    checkOpenStatus();
    const interval = window.setInterval(checkOpenStatus, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') ?? '');
    const phone = String(formData.get('phone') ?? '');
    const party = String(formData.get('party') ?? '');
    const date = String(formData.get('date') ?? '');
    const time = String(formData.get('time') ?? '');
    const note = String(formData.get('note') ?? '').trim();

    const message =
      lang === 'zh'
        ? [
            '你好 Wonderful 9，我想预订桌位。',
            `姓名：${name}`,
            `电话：${phone}`,
            `人数：${party} 位`,
            `日期：${date}`,
            `时间：${time}`,
            ...(note ? [`备注：${note}`] : []),
          ].join('\n')
        : [
            'Hi Wonderful 9, I would like to book a table.',
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Party size: ${party}`,
            `Date: ${date}`,
            `Time: ${time}`,
            ...(note ? [`Notes: ${note}`] : []),
          ].join('\n');

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="brand" href="#top" aria-label="Wonderful 9 Restaurant & Cafe">
            <img
              src="/images/wonderful-9-logo.png"
              width="958"
              height="440"
              alt="Wonderful 9 Restaurant & Cafe"
            />
          </a>

          <nav className="desktopNav" aria-label="Primary navigation">
            {k.nav.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <div className="headerActions">
            <div className="languageSwitch" aria-label="Language selection">
              <button
                type="button"
                className={lang === 'zh' ? 'active' : ''}
                onClick={() => setLang('zh')}
                aria-pressed={lang === 'zh'}
              >
                中
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <a className="headerCta" href="#reserve">
              {k.book}
            </a>

            <button
              className="menuButton"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? k.closeMenu : k.openMenu}
            >
              <MenuToggleIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          className={`mobileNav ${mobileOpen ? 'open' : ''}`}
          aria-label="Mobile navigation"
        >
          {k.nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)}>
              {label}
              <ArrowRightIcon />
            </a>
          ))}
          <a href="#reserve" onClick={() => setMobileOpen(false)}>
            {k.book}
            <ArrowRightIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="heroGlow" aria-hidden="true" />
          <div className="heroContent">
            <p className="eyebrow">{k.eyebrow}</p>
            <h1>
              <span>{k.heroLine1}</span>
              <em>{k.heroLine2}</em>
            </h1>
            <p className="heroBody">{k.heroBody}</p>

            <div className="heroButtons">
              <a
                className="button buttonPrimary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                {k.whatsapp}
              </a>
              <a
                className="button buttonGhost"
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
              >
                <PinIcon />
                {k.directions}
              </a>
            </div>

            <div className="openStatus" aria-live="polite">
              <span
                className={isOpenNow ? 'statusDot open' : 'statusDot'}
                aria-hidden="true"
              />
              {isOpenNow === null ? k.openDaily : isOpenNow ? k.openNow : k.closedNow}
            </div>
          </div>

          <div className="heroVisual" aria-label="Wonderful 9 venue">
            <div className="heroPhotoMain">
              <img
                src="/images/wonderful-9-storefront.png"
                alt={
                  lang === 'zh'
                    ? 'Wonderful 9 位于 Kepong 的暖色入口'
                    : 'Warmly lit entrance to Wonderful 9 in Kepong'
                }
              />
            </div>
            <div className="heroPhotoInset">
              <img
                src="/images/open-mic-singer.png"
                alt={
                  lang === 'zh'
                    ? 'Wonderful 9 的霓虹桌球桌'
                    : 'Neon-lit snooker table at Wonderful 9'
                }
              />
              <span>SNOOKER · 唱 K</span>
            </div>
            <div className="heroStamp" aria-hidden="true">
              <span>OPEN</span>
              <strong>7</strong>
              <small>DAYS</small>
            </div>
          </div>
        </section>

        <section className="factBar" aria-label="Key venue information">
          <div>
            <ClockIcon />
            <span>{k.openDaily}</span>
          </div>
          <div>
            <PinIcon />
            <span>Metro Prima · Kepong</span>
          </div>
          <div>
            <WhatsAppIcon />
            <span>Karaoke · Snooker · Dine-in</span>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="sectionIntro">
            <p className="sectionLabel">{k.featureLabel}</p>
            <h2>{k.featureTitle}</h2>
            <p>{k.featureBody}</p>
          </div>

          <div className="experienceGrid">
            {k.experiences.map((exp, index) => (
              <article key={exp.kicker} className="experienceCard">
                <img
                  src={EXPERIENCE_IMAGES[index].src}
                  alt={lang === 'zh' ? EXPERIENCE_IMAGES[index].altZh : EXPERIENCE_IMAGES[index].altEn}
                />
                <div className="cardShade" aria-hidden="true" />
                <div className="cardCopy">
                  <span>{exp.kicker}</span>
                  <h3>{exp.title}</h3>
                  <p>{exp.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="menuSection" id="menu">
          <div className="menuInner">
            <div className="menuHeader">
              <div>
                <p className="sectionLabel dark">{k.menuLabel}</p>
                <h2>{k.menuTitle}</h2>
              </div>
              <p>{k.menuBody}</p>
            </div>

            <div className="menuTableWrap">
              <div className="menuTable" role="table" aria-label={k.menuLabel}>
                <div className="menuRow menuHead" role="row">
                  <span role="columnheader">{k.brand}</span>
                  <span role="columnheader">{k.bucket}</span>
                  <span role="columnheader">{k.combo}</span>
                  <span role="columnheader">{k.carton}</span>
                </div>
                {DRINKS_MENU.map((item) => (
                  <div key={item.brand} className="menuRow" role="row">
                    <strong role="cell">{item.brand}</strong>
                    <span role="cell">{item.bucket}</span>
                    <span role="cell">{item.combo}</span>
                    <span role="cell">{item.carton ?? k.unavailable}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="menuNote">{k.menuNote}</p>

            <div className="groupFeature">
              <div className="groupImage">
                <img
                  src="/images/buffet-pr-event.png"
                  alt={
                    lang === 'zh'
                      ? 'Wonderful 9 聚会自助餐菜品'
                      : 'Buffet food prepared for a group event at Wonderful 9'
                  }
                />
              </div>
              <div className="groupCopy">
                <p>{k.foodKicker}</p>
                <h3>{k.foodTitle}</h3>
                <span>{k.foodBody}</span>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  {k.planNight}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="galleryIntro">
            <p className="sectionLabel">{k.galleryLabel}</p>
            <h2>{k.galleryTitle}</h2>
            <p>{k.galleryBody}</p>
          </div>

          <div className="galleryGrid">
            <figure className="galleryTall">
              <img
                src="/images/custom-image.jpg.png"
                alt={
                  lang === 'zh'
                    ? 'Wonderful 9 热闹的店内聚会'
                    : 'A lively gathering inside Wonderful 9'
                }
              />
            </figure>
            <figure>
              <img
                src="/images/open-hours-snooker.png"
                alt={lang === 'zh' ? '客人在 Wonderful 9 唱歌' : 'Guests singing at Wonderful 9'}
              />
            </figure>
            <figure>
              <img
                src="/images/open-mic-singer.png"
                alt={
                  lang === 'zh'
                    ? 'Wonderful 9 的桌球台'
                    : 'The snooker table at Wonderful 9'
                }
              />
            </figure>
          </div>
        </section>

        <section className="reservation" id="reserve">
          <div className="reservationPitch">
            <p className="sectionLabel">{k.reserveLabel}</p>
            <h2>{k.reserveTitle}</h2>
            <p>{k.reserveBody}</p>
            <div className="reservationContact">
              <a href={`tel:${PHONE_INT}`}>
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
              <span>{k.openDaily}</span>
            </div>
          </div>

          <form className="bookingForm" onSubmit={handleBookingSubmit}>
            <div className="formGrid">
              <label>
                <span>{k.fields.name}</span>
                <input
                  name="name"
                  type="text"
                  placeholder={k.placeholders.name}
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                <span>{k.fields.phone}</span>
                <input
                  name="phone"
                  type="tel"
                  placeholder={k.placeholders.phone}
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </label>

              <label>
                <span>{k.fields.party}</span>
                <select name="party" defaultValue="4" required>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {k.guests}
                    </option>
                  ))}
                  <option value="12+">12+</option>
                </select>
              </label>

              <label>
                <span>{k.fields.date}</span>
                <input name="date" type="date" min={todayStr} required />
              </label>

              <label className="fullWidth">
                <span>{k.fields.time}</span>
                <select name="time" defaultValue="20:30" required>
                  {[
                    '15:30',
                    '16:30',
                    '17:30',
                    '18:30',
                    '19:30',
                    '20:30',
                    '21:30',
                    '22:30',
                    '23:30',
                    '00:30',
                    '01:30',
                  ].map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </label>

              <label className="fullWidth">
                <span>{k.fields.note}</span>
                <textarea
                  name="note"
                  rows={3}
                  placeholder={k.placeholders.note}
                />
              </label>
            </div>

            <button className="formSubmit" type="submit">
              <WhatsAppIcon />
              {k.sendBooking}
              <ArrowRightIcon />
            </button>
            <p className="formNote">{k.formNote}</p>
          </form>
        </section>

        <section className="visit section" id="visit">
          <div className="visitPhoto">
            <img
              src="/images/wonderful-9-storefront.png"
              alt={
                lang === 'zh'
                  ? 'Wonderful 9 Restaurant & Cafe 的入口'
                  : 'Entrance to Wonderful 9 Restaurant & Cafe'
              }
            />
            <div className="visitPin">
              <PinIcon />
              <span>46-1</span>
            </div>
          </div>

          <div className="visitInfo">
            <p className="sectionLabel">{k.visitLabel}</p>
            <h2>{k.visitTitle}</h2>
            <dl>
              <div>
                <dt>{k.address}</dt>
                <dd>46-1, Jln Metro Perdana Barat 3, Taman Usahawan Kepong, 52100 Kuala Lumpur</dd>
              </div>
              <div>
                <dt>{k.hours}</dt>
                <dd>
                  {k.everyDay}
                  <br />
                  3:30 PM – 2:00 AM
                </dd>
              </div>
              <div>
                <dt>{k.call}</dt>
                <dd>
                  <a href={`tel:${PHONE_INT}`}>{PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt>{k.email}</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
            </dl>
            <a
              className="button buttonPrimary visitButton"
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
            >
              <PinIcon />
              {k.openMaps}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footerInner">
          <div>
            <img
              src="/images/wonderful-9-logo.png"
              width="958"
              height="440"
              alt="Wonderful 9 Restaurant & Cafe"
            />
            <p>{k.footerLine}</p>
          </div>

          <div className="footerLinks">
            <a href={MAPS_URL} target="_blank" rel="noreferrer">
              Metro Prima · Kepong
            </a>
            <a href={`tel:${PHONE_INT}`}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>

          <p className="copyright">
            © {new Date().getFullYear()} Wonderful 9 Restaurant & Cafe
          </p>
        </div>
      </footer>

      <div className="mobileActionBar">
        <a href={`tel:${PHONE_INT}`}>
          <PhoneIcon />
          {k.mobileCall}
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          {k.mobileBook}
        </a>
      </div>
    </>
  );
}

export default App;
