export type SceneKey = "home" | "works" | "about" | "skills" | "contact";

export const sceneLines: Record<SceneKey, string> = {
  home: "初めまして！総合デジタルクリエイターの Etsunobu Nagai です！私のことをぜひ知ってください！",
  works: "ここは作品ギャラリーだよ。気になる展示を見てみてね！",
  about: "これまで歩んできた道のりをまとめたよ。少しだけ自己紹介しよう。",
  skills: "得意領域やツール、進め方をここで案内するよ。",
  contact: "ご相談やお仕事の問い合わせは、ここから気軽にどうぞ！"
};

export const sceneBackgrounds: Record<SceneKey, string> = {
  home: "/images/bg/home.webp",
  works: "/images/bg/works-dummy.png",
  about: "/images/bg/about-dummy.png",
  skills: "/images/bg/skills-dummy.png",
  contact: "/images/bg/contact-dummy.png"
};
