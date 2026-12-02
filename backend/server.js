require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const app = express();

const allowedOrigins = [
  "https://requirement-quotation-system-hm8d-eg747eupa-paradox16.vercel.app",
  "http://localhost:5173",
];
const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn("[cors] rejected origin", { origin: origin.slice(0, 200) });
      callback(new Error("CORS origin not allowed"));
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use((req, res, next) => {
  const endpoint = req.path === "/api/auth/me"
    ? "auth.me"
    : req.path.startsWith("/api/projects")
      ? "projects"
      : null;

  if (!endpoint) return next();

  const startedAt = Date.now();
  res.on("finish", () => {
    if (endpoint !== "auth.me" && res.statusCode < 400) return;
    console.info("[request-diagnostic]", {
      endpoint,
      method: req.method,
      status: res.statusCode,
      durationMs: Date.now() - startedAt,
      origin: req.get("origin") || null,
      hasSessionCookie: Boolean(req.cookies?.token),
      hasBearerToken: /^Bearer\s/i.test(req.get("authorization") || ""),
      authenticated: Boolean(req.user),
    });
  });
  next();
});
app.use((req, res, next) => {
  if (safeMethods.has(req.method) || !req.cookies?.token) return next();

  const origin = req.get("origin");
  if (origin && allowedOrigins.includes(origin)) return next();

  console.warn("[csrf] rejected cookie-authenticated request", {
    method: req.method,
    path: req.path,
    origin: origin ? origin.slice(0, 200) : null,
  });
  return res.status(403).json({ message: "Request origin not allowed" });
});
app.get("/", (req, res) =>
  res.json({ message: "Requirement & Quotation API is running" }),
);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use((err, req, res, next) => {
  console.error("[api] unhandled request error", {
    method: req.method,
    path: req.path,
    errorName: err.name,
    errorCode: err.code,
  });
  res.status(500).json({ message: "Internal server error" });
});
const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB()
    .then(() =>
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`)),
    )
    .catch((err) => {
      console.error("Database connection failed:", err);
      process.exit(1);
    });
}

module.exports = app;
