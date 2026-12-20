import mongoose from "mongoose";
import nodemailer from "nodemailer";
import ContactMessage from "../models/ContactMessage.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContact(body) {
  const fields = {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
    subject: typeof body.subject === "string" ? body.subject.trim() : "",
    message: typeof body.message === "string" ? body.message.trim() : "",
  };

  if (fields.name.length < 2 || fields.name.length > 80) {
    return { error: "Name must be between 2 and 80 characters." };
  }
  if (fields.email.length > 254 || !emailPattern.test(fields.email)) {
    return { error: "Enter a valid email address." };
  }
  if (fields.subject.length < 3 || fields.subject.length > 120) {
    return { error: "Subject must be between 3 and 120 characters." };
  }
  if (fields.message.length < 10 || fields.message.length > 3000) {
    return { error: "Message must be between 10 and 3000 characters." };
  }
  return { fields };
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function postContact(req, res, next) {
  const body = req.body ?? {};
  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(400).json({ message: "Invalid form submission." });
  }

  const { fields, error } = validateContact(body);
  if (error) return res.status(400).json({ message: error });

  const { CONTACT_TO, CONTACT_FROM } = process.env;
  const transporter = createTransporter();
  if (!CONTACT_TO || !CONTACT_FROM || !transporter) {
    return res.status(503).json({
      message: "The contact service is not configured yet. Please try again later.",
    });
  }

  try {
    if (mongoose.connection.readyState === 1) {
      await ContactMessage.create(fields);
    }

    await transporter.sendMail({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: fields.email,
      subject: "New portfolio contact form message",
      text: [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Subject: ${fields.subject}`,
        "",
        fields.message,
      ].join("\n"),
    });

    return res.status(200).json({ message: "Your message has been sent." });
  } catch (sendError) {
    return next(sendError);
  }
}
