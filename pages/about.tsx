// pages/about.tsx
import { useCallback, useEffect, useRef, useState } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";
import { sceneBackgrounds } from "@/lib/scenes";

const TYPE_MS = 50;

const INTRO_TEXT =
  "これまで歩んできた道のりをまとめたよ。少しだけ自己紹介しよう。";

type Step = { text: string; image?: string };

const steps: Step[] = [
  { text: "私は明太子の有名な県の福岡に在住しています。", image: "/images/fukuoka-mentaiko.png" },
  { text: "1988/09/09生まれの３７歳。３児のパパをしています。", image: "/images/family.png" },
  { text: "2019〜2023年は飲食店を経営していました（売上700%UPでバイアウト）。", image: "/images/restaurant.png" },
  { text: "私はマーケティングが得意で2024年の活動では受託したSNS運用で2週間で1.2億売上獲得達成できました(LTV換算)。", image: "/images/marketing.png" },
  { text: "2025年には自分のTikTok新規アカウントを開設し運用開始4日でミリオン再生+30万円の収益化も達成しました。", image: "/images/tiktok.png" },
  { text: "私はマーケティング×WEB制作・動画制作・アプリ開発が得意分野です！受託以外の時間は個人開発を行い技術向上に日々勤しんでいます！", image: "/images/development.png" },
  { text: "WEB制作・動画制作・アプリ開発・SNS運用での課題解決の伴走者としてプロジェクトに参加できることを楽しみにしています！", image: "/images/contact.png" },
];

export default function About() {
  // イントロ
  const [inIntro, setInIntro] = useState(true);
  const [introTyped, setIntroTyped] = useState("");
  const [introTyping, setIntroTyping] = useState(false);
  const [introEnter, setIntroEnter] = useState(false);

  // 本編
  const [stepIndex, setStepIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [showImage, setShowImage] = useState(false);

  // 最終：フォーム
  const [showForm, setShowForm] = useState(false);

  // ---- StrictMode & タイマー/abort 管理 ------------------------------------
  // Next/React StrictMode(開発時)での二重実行を抑止
  const introStartedRef = useRef(false);
  const stepAbortRef = useRef(0);      // 本編のタイピング abort トークン
  const introAbortRef = useRef(0);     // イントロのタイピング abort トークン
  const timeoutsRef = useRef<number[]>([]); // 全 setTimeout を保持して一括クリア

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };
  const setSafeTimeout = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeoutsRef.current.push(id);
    return id;
  };

  // ---- イントロ：タイプ開始（StrictMode セーフ） ---------------------------
  useEffect(() => {
    if (introStartedRef.current) return; // StrictMode の二重実行を防ぐ
    introStartedRef.current = true;

    setIntroTyped("");
    setIntroTyping(true);
    setIntroEnter(false);

    introAbortRef.current += 1;
    const token = introAbortRef.current;

    const typeNext = (i: number) => {
      // abort 済みなら中断
      if (introAbortRef.current !== token) return;

      if (i < INTRO_TEXT.length) {
        setIntroTyped((prev) => prev + INTRO_TEXT[i]);
        setSafeTimeout(() => typeNext(i + 1), TYPE_MS);
      } else {
        setIntroTyping(false);
        setSafeTimeout(() => setIntroEnter(true), 250);
      }
    };

    typeNext(0);

    return () => {
      // アンマウント/再マウント時の競合回避
      introAbortRef.current += 1;
      clearAllTimeouts();
    };
  }, []);

  // ---- 本編：指定インデックスのステップを開始 ------------------------------
  const startStep = useCallback((index: number) => {
    const s = steps[index];
    // 既存タイピングをキャンセル
    stepAbortRef.current += 1;
    const token = stepAbortRef.current;

    // UI 初期化
    clearAllTimeouts();
    setTyped("");
    setIsTyping(true);
    setShowEnter(false);
    setShowForm(false);

    // 画像プリロード
    setShowImage(false);
    if (s.image) {
      const img = new Image();
      img.onload = () => {
        // 既に別ステップへ進んでいれば表示しない
        if (stepAbortRef.current !== token) return;
        setShowImage(true);
      };
      img.onerror = () => {
        if (stepAbortRef.current !== token) return;
        setShowImage(false);
      };
      img.src = s.image;
    }

    const typeNext = (i: number) => {
      if (stepAbortRef.current !== token) return; // 中断
      if (i < s.text.length) {
        setTyped((prev) => prev + s.text[i]);
        setSafeTimeout(() => typeNext(i + 1), TYPE_MS);
      } else {
        setIsTyping(false);
        setSafeTimeout(() => setShowEnter(true), 300);
      }
    };

    typeNext(0);
  }, []);

  // イントロ → 本編へ
  const proceedFromIntro = useCallback(() => {
    if (introTyping) return; // タイピング中は無視
    setInIntro(false);
    setStepIndex(0);
    startStep(0);
  }, [introTyping, startStep]);

  // 次へ
  const handleNext = useCallback(() => {
    if (isTyping) return; // タイピング中は無視
    const isLast = stepIndex >= steps.length - 1;
    if (!isLast) {
      const next = stepIndex + 1;
      setStepIndex(next);
      startStep(next);
    } else {
      // フォーム表示に切替
      clearAllTimeouts();
      stepAbortRef.current += 1; // 以降のタイプを無効化
      setShowEnter(false);
      setShowImage(false);
      setShowForm(true);
    }
  }, [isTyping, stepIndex, startStep]);

  // Enter キー
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (inIntro && introEnter) proceedFromIntro();
      if (!inIntro && showEnter) handleNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inIntro, introEnter, showEnter, proceedFromIntro, handleNext]);

  // 最終クリーンアップ
  useEffect(() => {
    return () => {
      clearAllTimeouts();
      introAbortRef.current += 1;
      stepAbortRef.current += 1;
    };
  }, []);

  return (
    <Layout title="経歴 | iNK PORTAL" bgImage={sceneBackgrounds?.about || "/images/story-bg.jpg"}>
      <div className="aa-stage">
        {/* キャラ */}
        <div className="aa-navi aa-navi--visible">
          <Navigator />
        </div>

        {/* 右側：画像 or フォーム（同じボックスで切替） */}
        {!inIntro && (
          <aside
            className={`aa-sideBox ${showImage || showForm ? "aa-sideBox--visible" : ""}`}
            aria-live="polite"
          >
            {showForm ? (
              <div className="aa-sideCard">
                <div className="aa-sideCard__head">お問い合わせ</div>
                <form
                  className="aa-sideCard__body"
                  action="mailto:e.nagai1400@outlook.jp"
                  method="post"
                  encType="text/plain"
                >
                  <label className="aa-field">
                    <span className="aa-field__label">お名前</span>
                    <input className="aa-field__input" type="text" name="name" required />
                  </label>
                  <label className="aa-field">
                    <span className="aa-field__label">メール</span>
                    <input className="aa-field__input" type="email" name="email" required />
                  </label>
                  <label className="aa-field">
                    <span className="aa-field__label">メッセージ</span>
                    <textarea className="aa-field__textarea" name="message" rows={5} required />
                  </label>
                  <div className="aa-sideCard__actions">
                    <button className="btn" type="submit">送信</button>
                  </div>
                </form>
              </div>
            ) : (
              steps[stepIndex]?.image && (
                <img
                  className="aa-sideImage"
                  src={steps[stepIndex].image}
                  alt=""
                  loading="lazy"
                />
              )
            )}
          </aside>
        )}

        {/* ダイアログ */}
        <div className="aa-dialog" role="status" aria-live="polite">
          <div className="aa-dialog__name">
            <span className="aa-dialog__nameText">ナビゲーター</span>
          </div>

          <div className="aa-dialog__inner">
            <p className="aa-dialog__text">
              {inIntro ? introTyped : typed}
              {(inIntro ? introTyping : isTyping) && <span className="aa-caret" aria-hidden="true" />}
            </p>
          </div>

          <div className="aa-dialog__next">
            {inIntro ? (
              introEnter && (
                <button
                  type="button"
                  className="btn"
                  onClick={proceedFromIntro}
                  aria-label="次へ（Enter）"
                >
                  Enter
                </button>
              )
            ) : (
              showEnter && (
                <button
                  type="button"
                  className="btn"
                  onClick={handleNext}
                  aria-label="次へ（Enter）"
                >
                  Enter
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
