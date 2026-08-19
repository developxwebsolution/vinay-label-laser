import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/data/site";

// This route must run on the Node.js runtime (not Edge) because nodemailer
// needs Node's net/tls modules.
export const runtime = "nodejs";

const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024; // 8MB

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    // Honeypot: a hidden field named "company_website" that real visitors
    // never see or fill. Bots that auto-fill every field will trip it.
    if (String(formData.get("company_website") || "").trim().length > 0) {
      // Pretend success so the bot doesn't learn anything, but do nothing.
      return NextResponse.json({ success: true });
    }

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const product = String(formData.get("product") || "").trim();
    const quantity = String(formData.get("quantity") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const sourcePage = String(formData.get("source_page") || "").trim();
    const file = formData.get("design_file");

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone are required." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const toEmail = process.env.CONTACT_TO_EMAIL || gmailUser;

    if (!gmailUser || !gmailAppPassword) {
      console.error(
        "Enquiry form: GMAIL_USER / GMAIL_APP_PASSWORD are not configured."
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Email sending isn't configured yet. Please contact us directly by phone or WhatsApp in the meantime.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailAppPassword },
    });

    const rows: [string, string][] = [
      ["Name", name],
      ["Phone", phone],
      ["Email", email || "—"],
      ["Company", company || "—"],
      ["Product", product || "—"],
      ["Quantity", quantity || "—"],
      ["Page", sourcePage || "—"],
    ];

    const html = `
      <div style="font-family: Arial, sans-serif; color: #111111; max-width: 560px;">
        <h2 style="margin-bottom: 4px;">New Enquiry — ${escapeHtml(site.name)}</h2>
        <table style="border-collapse: collapse; width: 100%; margin-top: 16px;">
          ${rows
            .map(
              ([label, value]) => `
            <tr>
              <td style="padding: 6px 12px 6px 0; color: #6B6B6B; font-size: 13px; vertical-align: top; white-space: nowrap;">${escapeHtml(label)}</td>
              <td style="padding: 6px 0; font-size: 14px;">${escapeHtml(value)}</td>
            </tr>`
            )
            .join("")}
        </table>
        ${
          message
            ? `<div style="margin-top: 16px;">
                <p style="color: #6B6B6B; font-size: 13px; margin-bottom: 4px;">Message</p>
                <p style="font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</p>
              </div>`
            : ""
        }
      </div>
    `;

    const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n") + (message ? `\n\nMessage:\n${message}` : "");

    const attachments: { filename: string; content: Buffer }[] = [];
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_ATTACHMENT_BYTES) {
        return NextResponse.json(
          { success: false, error: "Attached file is too large (max 8MB)." },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({ filename: file.name, content: buffer });
    }

    await transporter.sendMail({
      from: `"${site.name} Website" <${gmailUser}>`,
      to: toEmail,
      replyTo: email || undefined,
      subject: `New enquiry from ${name}${product ? ` — ${product}` : ""}`,
      text,
      html,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Enquiry form submission failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong sending your enquiry. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }
}
