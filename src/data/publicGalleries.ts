import { events } from "./events";

export const announcement = events.find((entry) => entry.id === "2026-10-08-crazy-party-announcement")!;
export const show = events.find(e => e.id === "2026-11-21-crazy-party-macau")!;
export const film = events.find(e => e.id === "2026-12-11-crazy-party-behind")!;
export const stage = show.additionalSources![0];
export const thanks = "https://weibo.com/6269525799/RsLPugKZ9";
export const gifts = "https://weibo.com/6269525799/Ru64WeOeP";
export const partyTitle = "陳偉霆 Crazy Party 瘋狂派對";
export const partyGallery = [{
  publishedDate: "2026-10-08", title: "2026-10-08 官宣圖片",
  image: announcement.image!,
  alt: announcement.imageAlt,
  source: announcement.imageSource!,
  sourceUrl: announcement.sourceUrl!,
  sourcePrefix: "圖片來源：",
}, ...[
  "紅色舞台燈光下的群舞",
  "陳偉霆與舞者同台演出",
  "陳偉霆在鍵盤前演唱",
  "陳偉霆與舞者的舞台造型",
].map((alt, i) => ({
  publishedDate: "2026-11-22", title: "2026-11-22｜舞台照 " + (i + 1),
  image: "/events/crazy-party-2026/" + (i + 1) + ".jpg",
  alt, source: "英皇娱乐--北京", sourceUrl: stage.url,
})), {
  publishedDate: "2026-11-24", title: "2026-11-24｜活動回顧", image: "/events/crazy-party-2026/5.jpg",
  alt: "彩紙飄落的演出現場與觀眾席", source: "w-Daily", sourceUrl: thanks,
}, {
  publishedDate: "2026-12-02", title: "2026-12-02｜分分鐘想向你匯報（Live 封面）", image: "/events/crazy-party-2026/6.jpg",
  alt: "粉絲帶來的家鄉紀念品", source: "w-Daily", sourceUrl: gifts,
}, {
  publishedDate: "2026-12-11", title: "2026-12-11｜幕後紀錄封面", image: "/events/crazy-party-2026/7.jpg",
  alt: "舞台大螢幕上的 Crazy Party 字樣", source: "William威廉陈伟霆", sourceUrl: film.sourceUrl!,
}];

interface GalleryItem { title: string; image: string; source: string; sourceUrl: string; }
export const timaGallery: GalleryItem[] = [
  { title: "", image: "https://media.williamchanfanpage.com/events/2026-tima/006Qii3Rgy1ige3vbhhbhj36qo8zk7wj.jpg", source: "英皇娛樂－北京（官方微博）", sourceUrl: "https://weibo.com/3270824053/ReLCagXPd" },
  { title: "", image: "https://media.williamchanfanpage.com/events/2026-tima/006Qii3Rgy1ige4s305axj30qv0zt7kg.jpg", source: "w-Daily／陳偉霆工作室（官方微博）", sourceUrl: "https://weibo.com/6269525799/ReLNXtGia" },
  { title: "", image: "https://media.williamchanfanpage.com/events/2026-tima/c2f4d075ly1iget3urpg4j267y45du14.jpg", source: "英皇娛樂－北京（官方微博）", sourceUrl: "https://weibo.com/3270824053/ReRjPxOwS" },
  { title: "", image: "https://media.williamchanfanpage.com/events/2026-tima/c2f4d075ly1iget3xktexj235s23w7wi.jpg", source: "英皇娛樂－北京（官方微博）", sourceUrl: "https://weibo.com/3270824053/ReRjPxOwS" },
  { title: "", image: "https://media.williamchanfanpage.com/events/2026-tima/c2f4d075ly1iget43k4p9j245c67wx6x.jpg", source: "英皇娛樂－北京（官方微博）", sourceUrl: "https://weibo.com/3270824053/ReRjPxOwS" },
];


const imageUrl = "https://media.williamchanfanpage.com/events/2026-dormitory/events2026-dormitory-01.jpg";
export const imageSourceUrl = "https://weibo.com/3270824053/5335751204278142";
export const dormGallery = [{
  title: "",
  image: imageUrl,
  source: "英皇娛樂－北京（官方微博）",
  sourceUrl: imageSourceUrl,
  alt: "《我們的宿舍》節目相關官方宣傳圖片",
  ariaLabel: "開啟英皇娛樂－北京官方原圖",
  hideTitle: true,
  sourcePrefix: "圖片來源：",
  sourceSuffix: " →",
}];
