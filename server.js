import express from "express";
import path from "path";
import nodemailer from "nodemailer";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pages = ["index.html", "services.html", "about.html", "contact.html"];
pages.forEach((page) => {
  app.get(page === "index.html" ? "/" : `/${page}`, (req, res) => {
    res.sendFile(path.join(__dirname, "public", page));
  });
});

app.post("/api/enquiry", async (req, res) => {
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }
  const smtpUser = process.env.SMTP_USER || "aakarshvyas11@gmail.com";
  const smtpPass = process.env.SMTP_PASS || "";
  try {
    if (!smtpPass) {
      console.warn("SMTP_PASS not set. Skipping email send but accepting enquiry.");
      return res.status(202).json({ ok: true, skippedEmail: true });
    }
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass }
    });

    const info = await transporter.sendMail({
      from: "Vaultcrest Enquiries <no-reply@vaultcrest.in>",
      to: "aakarshvyas11@gmail.com",
      subject: "New Enquiry - Vaultcrest",
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\nMessage:\n${message}`
    });
    return res.json({ ok: true, id: info.messageId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: "Failed to send email" });
  }
});

app.listen(PORT, () => {
  console.log(`Vaultcrest server running on http://localhost:${PORT}`);
}); 