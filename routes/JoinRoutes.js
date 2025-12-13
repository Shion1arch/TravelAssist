import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Applicant from "../models/Applicant.js";

const router = express.Router();

// Ensure upload directory exists
const uploadDir = "uploads/resumes";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const safeName = file.originalname.replace(/\s+/g, "_");
    cb(null, Date.now() + "_" + safeName);
  },
});

// File filter – only pdf/doc/docx
const fileFilter = (req, file, cb) => {
  const allowed = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF, DOC, and DOCX files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// POST /api/join-us  (with resume upload)
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, phone, position, message } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required" });
    }

    if (!name || !email || !phone || !position) {
      return res.status(400).json({ error: "All required fields must be filled" });
    }

    const newApplicant = await Applicant.create({
      name,
      email,
      phone,
      position,
      message,
      resumePath: req.file.path,
    });

    return res.status(201).json({
      message: "Application submitted successfully",
      applicantId: newApplicant._id,
    });
  } catch (error) {
    console.error("Error in Join Us route:", error);
    return res.status(500).json({ error: "Server error, please try again later" });
  }
});

// (Optional) GET /api/join-us  – list all applicants (for admin use)
router.get("/", async (req, res) => {
  try {
    const applicants = await Applicant.find().sort({ createdAt: -1 });
    res.json(applicants);
  } catch (error) {
    console.error("Error fetching applicants:", error);
    res.status(500).json({ error: "Unable to fetch applicants" });
  }
});

export default router;
