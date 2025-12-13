// routes/contactRoutes.js
import express from "express";
import { body, validationResult } from "express-validator";
import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

const router = express.Router();

const sendNotificationEmail = async (contact) => {
  if (process.env.EMAIL_ENABLED !== "true") return;

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || "587", 10),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: process.env.NOTIFY_TO || process.env.EMAIL_USER,
    subject: `New trip enquiry: ${contact.subject}`,
    text: `
New enquiry received.

Name: ${contact.name}
Email: ${contact.email}
Phone: ${contact.phone}
Selected guide: ${contact.selectedGuide || "No preference"}
Trip details: ${contact.tripDetails}

Message:
${contact.message}

Sent at: ${contact.createdAt}
    `,
    html: `<p><strong>New enquiry received</strong></p>
      <p><b>Name:</b> ${contact.name}<br />
      <b>Email:</b> ${contact.email}<br />
      <b>Phone:</b> ${contact.phone}<br />
      <b>Selected guide:</b> ${contact.selectedGuide || "No preference"}</p>
      <p><b>Trip details:</b><br/>${contact.tripDetails.replace(/\n/g, "<br/>")}</p>
      <p><b>Message:</b><br/>${contact.message.replace(/\n/g, "<br/>")}</p>
      <p>Received at: ${contact.createdAt}</p>`,
  };

  await transporter.sendMail(mailOptions);
};

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone").trim().notEmpty().withMessage("Phone number is required").isLength({ min: 7 }).withMessage("Phone too short"),
    body("subject").trim().notEmpty().withMessage("Subject is required"),
    body("message").trim().notEmpty().withMessage("Message is required"),
    body("tripDetails").trim().notEmpty().withMessage("Trip details are required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });

    try {
      const { name, email, phone, subject, message, tripDetails, selectedGuide } = req.body;

      const contact = new Contact({
        name,
        email,
        phone,
        subject,
        message,
        tripDetails,
        selectedGuide: selectedGuide || "",
      });

      await contact.save();

      try {
        await sendNotificationEmail(contact);
      } catch (emailErr) {
        console.error("Failed to send notification email:", emailErr);
      }

      return res.status(201).json({ success: true, message: "Enquiry saved" });
    } catch (err) {
      console.error("Contact route error:", err);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

export default router;
