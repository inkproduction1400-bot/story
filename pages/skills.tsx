// pages/skills.tsx
import { useEffect, useRef, useState, useCallback } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";
import { sceneBackgrounds } from "@/lib/scenes";

const TYPE_MS = 45;
const SKILLS_TEXT =
  "要件定義から開発・運用まで対応可能です！①Strapiのカスタマイズ開発。②Reactでのフロント実装。③CMS移行や機能整理。④運用・保守。などフルスタック寄りの役割が対応領域です。";

// /public/images/1.png ~ /public/images/11.png を想定
const IMG_COUNT = 11;
const imgSrc = (i: number) => `/images/${i}.png`;

export default function Skills() {
  // --- 表示ステップ制御 ---------------------------------
  // ナビキャラ：即時フェードイン（見えない事象の対策としてディレイを外す）
  const [navVisible, setNavVisible] = useState(true);

  // タイプライター
  const [typed, setTyped] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // ギャラリー
  const [showGallery, setShowGallery] = useState(false);
  const [visibleFlags, setVisibleFlags] = useState<boolean[]>(
    Array.from({ length: IMG_COUNT }, () => false)
  );

  // タイマー一括管理
  const timeouts = useRef<number[]>([]);
  const abortToken = useRef(0);
  const setSafeTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeouts.current.push(id);
    return id;
  }, []);

  // --- タイプ開始 ---------------------------------------
  useEffect(() => {
    // 既存タイマー停止
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    abortToken.current += 1;
    const token = abortToken.current;

    setTyped("");
    setIsTyping(true);
    setShowGallery(false);
    setVisibleFlags(Array.from({ length: IMG_COUNT }, () => false));

    const typeNext = (i: number) => {
      if (abortToken.current !== token) return;
      if (i < SKILLS_TEXT.length) {
        setTyped((prev) => prev + SKILLS_TEXT[i]);
        setSafeTimeout(() => typeNext(i + 1), TYPE_MS);
      } else {
        setIsTyping(false);
        // テキスト完了→ギャラリーの順次フェード
        setSafeTimeout(() => startReveal(token), 200);
      }
    };
    typeNext(0);

    return () => {
      abortToken.current += 1;
      timeouts.current.forEach(clearTimeout);
      timeouts.current = [];
    };
  }, [setSafeTimeout]);

  // --- 画像の順次フェード表示（4列・半分サイズ） -------
  const startReveal = (tokenAtStart: number) => {
    if (abortToken.current !== tokenAtStart) return;

    setShowGallery(true);
    // 1枚ずつ表示（内部のカードが“下から湧く”アニメーション）
    const stepDelay = 120;
    for (let i = 0; i < IMG_COUNT; i++) {
      setSafeTimeout(() => {
        if (abortToken.current !== tokenAtStart) return;
        setVisibleFlags((prev) => {
          const next = prev.slice();
          next[i] = true;
          return next;
        });
      }, i * stepDelay);
    }
  };

  // --- 円形バブルの段階フェード（画像と同タイミング） ---
  useEffect(() => {
    if (!showGallery) return;

    const bubbles = document.querySelectorAll<HTMLElement>(".aa-bubble");
    bubbles.forEach((el, i) => {
      const id = window.setTimeout(() => {
        el.classList.add("is-visible");
      }, i * 200 + 500); // 画像の出現に少し遅らせる
      timeouts.current.push(id);
    });

    return () => {
      // この effect で積んだタイマーは上位のクリーンアップでも消えますが、ここでも安全に
      bubbles.forEach(() => {
        timeouts.current.forEach(clearTimeout);
      });
    };
  }, [showGallery]);

  return (
    <Layout title="スキル | iNK PORTAL" bgImage={sceneBackgrounds?.skills || "/images/story-bg.jpg"}>
      <div className="aa-stage">
        {/* ナビキャラ：中央固定（即時可視） */}
        <div className={`aa-navi ${navVisible ? "aa-navi--visible" : "aa-navi--hidden"}`}>
          <Navigator />
        </div>

        {/* ナビキャラ左に浮遊する円形パーツ */}
        <div className="aa-floatingBubbles">
          <div className="aa-bubble">WEBサイト</div>
          <div className="aa-bubble">アプリ開発</div>
          <div className="aa-bubble">動画制作</div>
          <div className="aa-bubble">SNS運用</div>
        </div>

        {/* 右サイド：4列グリッド（スクロール無しで収まる設計） */}
        <aside className={`aa-sideBox aa-sideBox--skills ${showGallery ? "aa-sideBox--visible" : ""}`}>
          <div className="aa-skillGrid aa-skillGrid--4col">
            {Array.from({ length: IMG_COUNT }, (_, i) => {
              const n = i + 1;
              return (
                <div
                  key={n}
                  className={`aa-skillGrid__item aa-skillGrid__item--half ${visibleFlags[i] ? "is-visible" : ""}`}
                >
                  <img
                    className="aa-skillGrid__img"
                    src={imgSrc(n)}
                    alt={`skill-${n}`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </aside>

        {/* ダイアログ（タイプ表示のみ） */}
        <div className="aa-dialog" role="status" aria-live="polite">
          <div className="aa-dialog__name">
            <span className="aa-dialog__nameText">ナビゲーター</span>
          </div>

          <div className="aa-dialog__inner">
            <p className="aa-dialog__text">
              {typed}
              {isTyping && <span className="aa-caret" aria-hidden="true" />}
            </p>
          </div>

        <div className="aa-dialog__next" aria-hidden="true">
            <span className="aa-next-triangle" />
          </div>
        </div>
      </div>
    </Layout>
  );
}
