import { useEffect, useState } from "react";

export default function LoadingScreen({
  minDuration = 1200,   // ミニマム表示時間（ms）
  onHide,
}: {
  minDuration?: number;
  onHide?: () => void;
}) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setHide(true);
      // フェードアウト時間後に通知
      setTimeout(() => onHide?.(), 350);
    };

    const t = setTimeout(finish, minDuration);

    if (document.readyState === "complete") {
      // 既に読み込み完了 → 最低時間のタイマーで閉じる
    } else {
      const onLoad = () => finish();
      window.addEventListener("load", onLoad, { once: true });
      return () => {
        window.removeEventListener("load", onLoad);
        clearTimeout(t);
      };
    }

    return () => clearTimeout(t);
  }, [minDuration, onHide]);

  return (
    <div className={`aa-loading ${hide ? "aa-loading--hide" : ""}`} aria-live="polite">
      <div className="loading-5" role="status" aria-label="Loading">
        <p>
          <span>L</span>
          <span>o</span>
          <span>a</span>
          <span>d</span>
          <span>i</span>
          <span>n</span>
          <span>g</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </p>
      </div>
    </div>
  );
}
