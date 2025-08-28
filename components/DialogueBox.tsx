import { useCallback } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

export default function DialogueBox({
  text,
  speaker = "ナビゲーター",
  speed = 22,
  onComplete,
}: {
  text: string;
  speaker?: string;
  speed?: number;
  onComplete?: () => void;
}) {
  const done = useCallback(() => onComplete?.(), [onComplete]);
  const typed = useTypewriter(text, speed, done);

  // ▼ 強調対象（赤はNGのため、色はCSS .aa-highlight で青系などに）
  const HIGHLIGHT = "Etsunobu Nagai";

  // ▼ typed（部分文字列）内に強調対象が「全文出現」したらだけ分割して装飾
  const idx = typed.indexOf(HIGHLIGHT);
  const renderedLine =
    idx === -1 ? (
      typed
    ) : (
      <>
        {typed.slice(0, idx)}
        <span className="aa-highlight">{HIGHLIGHT}</span>
        {typed.slice(idx + HIGHLIGHT.length)}
      </>
    );

  return (
    <div className="aa-dialog aa-dialog--aa" role="status" aria-live="polite">
      {/* 左のネームプレート */}
      <div className="aa-dialog__name" aria-hidden="true">
        <span className="aa-dialog__nameText">{speaker}</span>
      </div>

      {/* 本文エリア */}
      <div className="aa-dialog__inner">
        <p className="aa-dialog__text">
          {renderedLine}
          <span className="aa-caret" aria-hidden="true" />
        </p>
      </div>

      {/* 右の次へインジケーター（点滅） */}
      <div className="aa-dialog__next" aria-hidden="true">
        <span className="aa-next-triangle" />
      </div>
    </div>
  );
}
