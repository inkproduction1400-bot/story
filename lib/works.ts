// lib/works.ts
export type WorkItem = { title: string; url: string };
export type WorkCategoryKey = "homepage" | "lp" | "game" | "ai" | "saas";

export const workCategories: Record<WorkCategoryKey, { label: string; items: WorkItem[] }> = {
  homepage: {
    label: "ホームページ",
    items: [
      { title: "Corporate Site A", url: "https://inkproduction1400-bot.github.io/demosite/" },
      { title: "Brand Site B",    url: "https://ink-production-hero-bzayabl9z-nagais-projects-5022eddb.vercel.app" },
    ],
  },
  lp: {
    label: "LP",
    items: [
      { title: "Product LP Alpha", url: "https://example.com" },
      { title: "Campaign LP Beta", url: "https://inkproduction1400-bot.github.io/tiktok-lp-demo/" },
    ],
  },
  game: {
    label: "アプリ",
    items: [
      { title: "Mini Game: Pixel Quest", url: "https://inkproduction1400-bot.github.io/oniyome/" },
      { title: "WebGL Demo: Runner",     url: "https://travel-navi-ui.vercel.app" },
    ],
  },
  ai: {
    label: "AIソリューション",
    items: [
      { title: "Chatbot for Support",      url: "https://inkproduction1400-bot.github.io/-contact-AI/" },
      { title: "Vision Demo (OCR/Detect)", url: "https://banso-kun-dx-5hpm.vercel.app" },
    ],
  },
  saas: {
    label: "SNS運用",
    items: [
      { title: "Analytics Dashboard", url: "https://inkproduction1400-bot.github.io/tiktok-lp-demo/" },
      { title: "Automation Suite",    url: "https://example.com" },
    ],
  },
};
