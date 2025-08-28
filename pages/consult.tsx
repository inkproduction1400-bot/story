// pages/consult.tsx
import { useEffect, useRef, useState, useCallback } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";
import { sceneBackgrounds } from "@/lib/scenes";

const TYPE_MS = 45;

// 1本目のタイプテキスト
const CONSULT_TEXT =
  "ご相談ありがとうございます。プロジェクトの概要や目標、想定スケジュールをお聞かせください。最後にお問い合わせフォームを表示します。";

export default function Consult() {
  // ===== ステップ制御 =====
  const [navVisible, setNavVisible] = useState(false);   // ナビキャラ表示
  const [typed, setTyped] = useState("");                // タイプ出力
  const [isTyping, setIsTyping] = useState(false);       // タイピング中
  const [showForm, setShowForm] = useState(false);       // フォーム表示

  // タイマー一括管理
  const timeouts = useRef<number[]>([]);
  const abortToken = useRef(0);
  const setSafeTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeouts.current.push(id);
    return id;
  }, []);

  // ===== 入場：ナビ → タイプ → フォーム =====
  useEffect(() => {
    // 既存タイマー停止
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    abortToken.current += 1;
    const token = abortToken.current;

    // 1) ナビキャラ フェードイン
    setNavVisible(false);
    setTyped("");
    setIsTyping(false);
    setShowForm(false);

    setSafeTimeout(() => {
      if (abortToken.current !== token) return;
      setNavVisible(true);

      // 2) キャラ表示後 少し待ってタイプ開始
      setSafeTimeout(() => {
        if (abortToken.current !== token) return;
        startTyping(CONSULT_TEXT, () => {
          // 3) テキスト完了後 フォームをフェードイン
          setSafeTimeout(() => setShowForm(true), 250);
        }, token);
      }, 350);
    }, 150);

    return () => {
      abortToken.current += 1;
      timeouts.current.forEach(clearTimeout);
      timeouts.current = [];
    };
  }, [setSafeTimeout]);

  // ===== タイプ処理 =====
  const startTyping = (
    text: string,
    onDone: () => void,
    tokenAtStart: number
  ) => {
    setTyped("");
    setIsTyping(true);

    const tick = (i: number) => {
      if (abortToken.current !== tokenAtStart) return;
      if (i < text.length) {
        setTyped((prev) => prev + text[i]);
        setSafeTimeout(() => tick(i + 1), TYPE_MS);
      } else {
        setIsTyping(false);
        onDone();
      }
    };
    tick(0);

    // フォールバック（安全策）
    const fallbackMs = text.length * TYPE_MS + 1200;
    setSafeTimeout(() => {
      if (abortToken.current !== tokenAtStart) return;
      setIsTyping(false);
      onDone();
    }, fallbackMs);
  };

  return (
    <Layout
      title="相談 | iNK PORTAL"
      bgImage={sceneBackgrounds?.contact || sceneBackgrounds?.about || "/images/story-bg.jpg"}
    >
      <div className="aa-stage">
        {/* ナビキャラ（中央固定 / フェード） */}
        <div className={`aa-navi ${navVisible ? "aa-navi--visible" : "aa-navi--hidden"}`}>
          <Navigator />
        </div>

        {/* 右側：問い合わせフォーム（テキスト完了後にフェードイン） */}
        <aside className={`aa-sideBox ${showForm ? "aa-sideBox--visible" : ""}`} aria-live="polite">
          {showForm && (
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
                  <span className="aa-field__label">件名</span>
                  <input className="aa-field__input" type="text" name="subject" placeholder="ご相談の件（例：LP制作の相談）" />
                </label>

                <label className="aa-field">
                  <span className="aa-field__label">メッセージ</span>
                  <textarea className="aa-field__textarea" name="message" rows={6} required />
                </label>

                <div className="aa-sideCard__actions">
                  <button className="btn" type="submit">送信</button>
                </div>
              </form>
            </div>
          )}
        </aside>

        {/* 下部・タイプ表示ダイアログ */}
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
