import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const ok = (v: unknown, min: number, max: number): v is string => typeof v === "string" && v.trim().length >= min && v.length <= max;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return res.status(429).json({ error: "Too many messages, try again later." });
  hits.set(ip, [...recent, now]);

  const { name, email, subject, content, website } = req.body ?? {};
  if (website) return res.status(200).json({ ok: true });
  if (!ok(name, 2, 100) || !ok(subject, 3, 150) || !ok(content, 10, 5000) || !ok(email, 5, 200) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: "Please check the form and try again." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO) return res.status(500).json({ error: "Contact form isn't configured yet." });

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: CONTACT_FROM ?? CONTACT_TO,
      to: CONTACT_TO,
      replyTo: { name: name.replace(/[\r\n<>"]/g, ""), address: email },
      subject: `[huckinb.com] ${subject.replace(/[\r\n]/g, " ")}`,
      text: `From: ${name} <${email}>\n\n${content}`,
      html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p>${esc(content).replace(/\n/g, "<br>")}</p>`,
    });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: "Couldn't send your message. Please email me directly." });
  }
}
