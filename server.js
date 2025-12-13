// server.js (ESM) - PostgreSQL based, dynamic route mounting
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import { Pool } from "pg";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// --- middlewares
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// --- Postgres pool
const pool = new Pool({ connectionString: process.env.DB_URL });

// helper query wrapper
async function query(text, params) {
  const res = await pool.query(text, params);
  return res;
}

// auth middleware
function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "Missing auth header" });
  const token = header.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// --- helper to try import route modules (default-export router or module)
const tryImportRoute = async (routePath, mountPoint) => {
  try {
    const mod = await import(routePath);
    const router = mod.default ?? mod;
    app.use(mountPoint, router);
    console.log(`Mounted ${mountPoint} -> ${routePath}`);
  } catch (err) {
    console.warn(`Could not mount ${mountPoint} -> ${routePath} (${err.message})`);
  }
};

// --- built-in simple routes (auth + contact) kept here for convenience
// you can move these to routes/ files later and remove these blocks

// health
app.get("/health", (req, res) => res.json({ ok: true }));

// signup
app.post("/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Missing fields" });
  try {
    const exists = await query("SELECT id FROM users WHERE email = $1", [email]);
    if (exists.rowCount > 0) return res.status(400).json({ message: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const ins = await query(
      "INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id, email, name, role, created_at",
      [name || null, email, hash]
    );
    const user = ins.rows[0];
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.json({ token, user });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// login
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Missing fields" });
  try {
    const r = await query("SELECT id, email, name, password_hash, role FROM users WHERE email = $1", [email]);
    if (r.rowCount === 0) return res.status(401).json({ message: "Invalid credentials" });
    const user = r.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    delete user.password_hash;
    return res.json({ token, user });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// protected example: get current user
app.get("/auth/me", authRequired, async (req, res) => {
  const userId = req.user.id;
  const r = await query("SELECT id, name, email, role, created_at FROM users WHERE id = $1", [userId]);
  if (r.rowCount === 0) return res.status(404).json({ message: "Not found" });
  return res.json(r.rows[0]);
});

// contact endpoint (public)
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: "Missing fields" });
  try {
    const r = await query("INSERT INTO contacts (name,email,message) VALUES ($1,$2,$3) RETURNING id, created_at", [name, email, message]);
    return res.json({ ok: true, id: r.rows[0].id });
  } catch (err) {
    console.error("Contact error:", err);
    return res.status(500).json({ message: "DB error" });
  }
});

// admin: list contacts (protected + role check)
app.get("/contacts", authRequired, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });
  const r = await query("SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC LIMIT 500");
  return res.json(r.rows);
});

// --- Init: try to dynamically mount routes then start server
async function init() {
  // dynamically mount optional route files if present
  await tryImportRoute("./routes/contactRoutes.js", "/api/contact");
  await tryImportRoute("./routes/searchRoutes.js", "/api/search");
  await tryImportRoute("./routes/JoinRoutes.js", "/api/join");
  await tryImportRoute("./routes/guidesRoutes.js", "/api/guides");

  // serve frontend build in production (optional)
  if (process.env.NODE_ENV === "production") {
    const clientBuildPath = path.join(__dirname, "client", "dist");
    app.use(express.static(clientBuildPath));
    app.get(/^\/(?!api).*/, (req, res) => {
      res.sendFile(path.join(clientBuildPath, "index.html"));
    });
  }

  // 404 for unknown API endpoints under /api
  app.use("/api", (req, res) => {
    res.status(404).json({ success: false, message: "API endpoint not found" });
  });

  // global error handler
  app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  });

  const PORT = parseInt(process.env.PORT || "5000", 10);
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT} (env=${process.env.NODE_ENV || "dev"})`);
  });
}

init().catch((err) => {
  console.error("Failed to initialize server:", err);
  process.exit(1);
});
