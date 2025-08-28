// components/ContactForm.tsx
import { useState } from "react";

type Props = {
  title?: string;
};

export default function ContactForm({ title = "お問い合わせ" }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | "ok" | "ng">(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setDone(null);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "送信に失敗しました。");
      setDone("ok");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      setDone("ng");
      setError(err.message ?? "エラーが発生しました。");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="aa-modal"
      style={{
        width: "min(720px, 94vw)",
        background: "rgba(18,22,38,.92)",
        border: "1px solid rgba(255,255,255,.18)",
        borderRadius: 16,
      }}
    >
      <div className="aa-modal__header">
        <h3 className="aa-modal__title">{title}</h3>
      </div>
      <div className="aa-modal__body" style={{ padding: 16 }}>
        <form onSubmit={onSubmit} className="contact-form" noValidate>
          <label className="cf-row">
            <span>お名前</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="山田 太郎"
            />
          </label>

          <label className="cf-row">
            <span>メールアドレス</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="cf-row">
            <span>お問い合わせ内容</span>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ご用件をご記入ください。"
              rows={6}
            />
          </label>

          <div className="cf-actions">
            <button className="btn" disabled={sending}>
              {sending ? "送信中..." : "送信"}
            </button>
            {done === "ok" && <span className="cf-msg ok">送信しました。ありがとうございます！</span>}
            {done === "ng" && <span className="cf-msg ng">{error}</span>}
          </div>
        </form>
      </div>

      <style jsx>{`
        .contact-form { display: grid; gap: 12px; }
        .cf-row { display: grid; gap: 6px; }
        .cf-row > span { font-weight: 700; opacity: .9; }
        input, textarea {
          width: 100%; padding: 10px 12px; border-radius: 10px;
          background: rgba(255,255,255,.06); color: #fff;
          border: 1px solid rgba(255,255,255,.18);
          outline: none;
        }
        input:focus, textarea:focus {
          border-color: rgba(0,255,230,.6);
          box-shadow: 0 0 0 3px rgba(0,255,230,.2);
        }
        .cf-actions { display: flex; align-items: center; gap: 12px; margin-top: 4px; }
        .cf-msg.ok { color: #3be6b7; }
        .cf-msg.ng { color: #ffcc66; }
      `}</style>
    </div>
  );
}
