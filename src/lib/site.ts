import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'th' | 'en';
export type App = CollectionEntry<'apps'>;

export const CONTACT = 'creativemountaindevelopment@gmail.com';

/** Text shared by every app page. */
export const UI = {
  th: {
    soon: 'เร็วๆ นี้บน Google Play', googlePlay: 'โหลดบน Google Play', appStore: 'โหลดบน App Store',
    privacy: 'ความเป็นส่วนตัว', madeBy: 'ทำโดย CMD (Creative Mountain Development)', other: 'English', allApps: 'แอปทั้งหมด',
    updated: 'แก้ไขล่าสุด', play: 'ฟัง', websiteTitle: 'เว็บไซต์นี้',
    website: 'เว็บนี้ไม่ใช้คุกกี้และไม่มีตัวนับสถิติ หน้าเว็บอยู่บน GitHub Pages ซึ่งบันทึกหมายเลข IP ของผู้เข้าชมเพื่อความปลอดภัย',
  },
  en: {
    soon: 'Coming soon to Google Play', googlePlay: 'Get it on Google Play', appStore: 'Get it on the App Store',
    privacy: 'Privacy', madeBy: 'Made by CMD (Creative Mountain Development)', other: 'ไทย', allApps: 'All apps',
    updated: 'Last updated', play: 'Play', websiteTitle: 'This website',
    website: 'This site sets no cookies and runs no analytics. It is hosted on GitHub Pages, which logs visitors’ IP addresses for security.',
  },
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path}`.replace(/\/{2,}/g, '/');

export const appPath = (app: App, lang: Lang) => url(`${app.id}/${lang === app.data.languages[0] ? '' : `${lang}/`}`);
export const privacyPath = (app: App, lang: Lang) => url(`${app.id}/privacy/${lang === app.data.languages[0] ? '' : `${lang}/`}`);

export const getApps = async () => (await getCollection('apps')).sort((a, b) => a.data.order - b.data.order);

/** One route per app and language: { app, rest } where rest is empty for the main language. */
export const appRoutes = async () =>
  (await getApps()).flatMap((app) =>
    app.data.languages.map((lang, i) => ({ params: { app: app.id, lang: i === 0 ? undefined : lang }, props: { app, lang } })),
  );
