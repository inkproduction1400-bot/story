// lib/story.ts
export type StoryStep = {
    text: string;
    img?: string; // public 配下のパスを指定
  };
  
  export const storySteps: StoryStep[] = [
    { text: "私は明太子の有名な県の福岡に在住しています。", img: "/images/fukuoka-mentaiko.png" },
    { text: "1988/09/09生まれの３７歳。３児のパパをしています。", img: "/images/family.png" },
    { text: "2019〜2023年は飲食店を経営していました（売上700%UPでバイアウト）。", img: "/images/restaurant.png" },
    { text: "私はマーケティングが得意で2024年の活動では受託したSNS運用で2週間で1.2億売上獲得達成できました(LTV換算)。", img: "/images/sns.png" },
    { text: "2025年には自分のTikTok新規アカウントを開設し運用開始4日でミリオン再生+30万円の収益化も達成しました。", img: "/images/tiktok.png" },
    { text: "私はマーケティング×WEB制作・動画制作・アプリ開発が得意分野です！受託以外の時間は個人開発を行い技術向上に日々勤しんでいます！", img: "/images/dev.png" },
    { text: "WEB制作・動画制作・アプリ開発・SNS運用での課題解決の伴走者としてプロジェクトに参加できることを楽しみにしています！", img: "/images/project.png" },
  ];
  