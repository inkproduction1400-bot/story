// pages/api/contact.ts
import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

const TO_EMAIL = process.env.TO_EMAIL || "e.nagai1400@outlook.jp";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email, message は必須です。" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST || "smtp.office365.com",
      port: Number(process.env.MAIL_PORT || 587),
      secure: false, // STARTTLS
      auth: {
        user: process.env.MAIL_USER, // 送信元のOutlookアカウント
        pass: process.env.MAIL_PASS,
      },
      tls: { ciphers: "TLSv1.2" },
    });

    const fromName = String(name).trim();
    const mailFrom = process.env.MAIL_USER || TO_EMAIL;

    await transporter.sendMail({
      from: `"${fromName}" <${mailFrom}>`,
      replyTo: email,
      to: TO_EMAIL,
      subject: `【お問い合わせ】${fromName} 様より`,
      text: `お名前: ${fromName}\nメール: ${email}\n\n本文:\n${message}`,
      html: `
        <h2>Webサイトからのお問い合わせ</h2>
        <p><b>お名前:</b> ${escapeHtml(fromName)}</p>
        <p><b>メール:</b> ${escapeHtml(email)}</p>
        <hr/>
        <pre style="white-space:pre-wrap;font:inherit;">${escapeHtml(String(message))}</pre>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("MAIL ERROR:", err);
    return res.status(500).json({ error: "メール送信に失敗しました。" });
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]!));
}
