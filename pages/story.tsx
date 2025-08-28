// pages/story.tsx
import { useState, useEffect, useCallback, useRef } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";

type Step = {
  text: string;
  image?: string; // public/ からの絶対パス（.png）
};

const TYPE_MS = 50; // 1文字あたりの打鍵速度

const steps: Step[] = [
  { text: "私は明太子の有名な県の福岡に在住しています。", image: "/images/fukuoka-mentaiko.png" },
  { text: "1988/09/09生まれの３７歳。３児のパパをしています。", image: "/images/family.png" },
  { text: "2019〜2023年は飲食店を経営していました（売上700%UPでバイアウト）。", image: "/images/restaurant.png" },
  { text: "私はマーケティングが得意で2024年の活動では受託したSNS運用で2週間で1.2億売上獲得達成できました(LTV換算)。", image: "/images/marketing.png" },
  { text: "2025年には自分のTikTok新規アカウントを開設し運用開始4日でミリオン再生+30万円の収益化も達成しました。", image: "/images/tiktok.png" },
  { text: "私はマーケティング×WEB制作・動画制作・アプリ開発が得意分野です！受託以外の時間は個人開発を行い技術向上に日々勤しんでいます！", image: "/images/development.png" },
  { text: "WEB制作・動画制作・アプリ開発・SNS運用での課題解決の伴走者としてプロジェクトに参加できることを楽しみにしています！", image: "/images/contact.png" },
];

export default function Story() {
  // 進行管理
  const [stepIndex, setStepIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 表示制御
  const [showEnter, setShowEnter] = useState(false);
  const [showImage, setShowImage] = useState(false);

  // フェイルセーフ用
  const typingTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  // 画像プリロード（読み込めたらフェード）
  const preloadImage = useCallback((src?: string) => {
    setShowImage(false);
    if (!src) return;
    const img = new Image();
    img.onload = () => setShowImage(true);
    img.onerror = () => {
      // 画像が無くてもEnterは出るため、ここでは何もしない
      setShowImage(false);
    };
    img.src = src;
  }, []);

  // ステップ開始（タイプ→Enter表示→画像フェード）
  useEffect(() => {
    const text = steps[stepIndex].text;
    // 初期化
    setDisplayedText("");
    setShowEnter(false);
    setShowImage(false);
    setIsTyping(true);

    // 画像は先にプリロード開始
    preloadImage(steps[stepIndex].image);

    // タイプライター
    let i = 0;
    const tick = () => {
      setDisplayedText((prev) => prev + text[i]);
      i++;
      if (i >= text.length) {
        // 完了
        setIsTyping(false);
        // 少し間を置いてEnter表示
        window.setTimeout(() => setShowEnter(true), 300);
        // インターバル停止
        if (typingTimerRef.current) {
          window.clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
      }
    };
    typingTimerRef.current = window.setInterval(tick, TYPE_MS);

    // フェイルセーフ：理論上の完了時間 + バッファ後に強制Enter表示
    const expectedMs = text.length * TYPE_MS + 600;
    fallbackTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setShowEnter(true);
    }, expectedMs);

    return () => {
      if (typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [stepIndex, preloadImage]);

  // Enter/次へ
  const handleNext = useCallback(() => {
    if (isTyping) return; // タイプ中は無効
    if (stepIndex < steps.length - 1) {
      setStepIndex((v) => v + 1);
    } else {
      // 最終 → 問い合わせフォームをフェードイン
      const form = document.getElementById("contact-form");
      if (form) form.classList.add("visible");
    }
  }, [isTyping, stepIndex]);

  // Enterキーで進行
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && showEnter) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showEnter, handleNext]);

  // Navigator表示（TOPと同様の中央固定）
  return (
    <Layout title="経歴 | iNK PORTAL" bgImage="/images/story-bg.png">
      <div className="aa-stage">
        {/* キャラ（中央固定） */}
        <div className={`aa-navi aa-navi--visible`}>
          <Navigator />
        </div>

        {/* 右側イメージ：フェード表示 */}
        {steps[stepIndex].image && (
          <div className={`aa-imageBox ${showImage ? "aa-imageBox--visible" : ""}`}>
            <img src={steps[stepIndex].image} alt="illustration" loading="lazy" />
          </div>
        )}

        {/* ダイアログ（タイプライター風UIはCSSで既に整備済み） */}
        <div className="aa-dialog" role="status" aria-live="polite">
          <div className="aa-dialog__name">
            <span className="aa-dialog__nameText">ナビゲーター</span>
          </div>
          <div className="aa-dialog__inner">
            <p className="aa-dialog__text">
              {displayedText}
              {/* タイプ中だけキャレット点滅を表示 */}
              {isTyping && <span className="aa-caret" aria-hidden="true" />}
            </p>
          </div>
          <div className="aa-dialog__next">
            {showEnter && (
              <button
                type="button"
                className="btn"
                onClick={handleNext}
                aria-label="次へ（Enter）"
              >
                Enter
              </button>
            )}
          </div>
        </div>

        {/* 問い合わせフォーム（最後にフェードイン） */}
        <div
          id="contact-form"
          style={{
            position: "absolute",
            bottom: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 0,
            transition: "opacity .6s ease",
          }}
        >
          <form
            action="mailto:e.nagai1400@outlook.jp"
            method="post"
            encType="text/plain"
          >
            <label style={{ display: "block", marginBottom: 8 }}>
              お名前:
              <input
                type="text"
                name="name"
                style={{ marginLeft: 8, padding: "6px 8px", borderRadius: 8 }}
                required
              />
            </label>
            <label style={{ display: "block", marginBottom: 8 }}>
              メール:
              <input
                type="email"
                name="email"
                style={{ marginLeft: 8, padding: "6px 8px", borderRadius: 8 }}
                required
              />
            </label>
            <label style={{ display: "block", marginBottom: 12 }}>
              メッセージ:
              <textarea
                name="message"
                rows={4}
                style={{ marginLeft: 8, padding: "6px 8px", borderRadius: 8, minWidth: 260 }}
                required
              />
            </label>
            <button type="submit" className="btn">送信</button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
