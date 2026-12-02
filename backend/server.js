
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();

const allowedOrigins = [
  "https://requirement-quotation-system.vercel.app",
  "http://localhost:5173",
];

const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn("[cors] rejected origin", {
        origin: origin.slice(0, 200),
      });

      callback(new Error("CORS origin not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Connect to MongoDB for every serverless invocation.
// connectDB must reuse an existing connection/promise.
app.use(async (req, res, next) => {
  const hasBearerToken = /^Bearer\s/i.test(req.get("authorization") || "");
  if (
    req.method === "GET" &&
    req.path === "/api/auth/me" &&
    !req.cookies?.token &&
    !hasBearerToken
  ) {
    return next();
  }

  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("[database] connection failed", {
      message: err.message,
      name: err.name,
      code: err.code,
    });

    next(err);
  }
});

app.use((req, res, next) => {
  const endpoint =
    req.path === "/api/auth/me"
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
      hasBearerToken: /^Bearer\s/i.test(
        req.get("authorization") || "",
      ),
      authenticated: Boolean(req.user),
    });
  });

  next();
});

app.use((req, res, next) => {
  if (safeMethods.has(req.method) || !req.cookies?.token) {
    return next();
  }

  const origin = req.get("origin");

  if (origin && allowedOrigins.includes(origin)) {
    return next();
  }

  console.warn("[csrf] rejected cookie-authenticated request", {
    method: req.method,
    path: req.path,
    origin: origin ? origin.slice(0, 200) : null,
  });

  return res.status(403).json({
    message: "Request origin not allowed",
  });
});

app.get("/", (req, res) => {
  res.json({
    message: "Requirement & Quotation API is running",
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));

app.use((req, res) => {
  res.status(404).json({ message: "API route not found" });
});

app.use((err, req, res, next) => {
  console.error("[api] unhandled request error", {
    method: req.method,
    path: req.path,
    errorName: err.name,
    errorCode: err.code,
    message: err.message,
  });

  if (res.headersSent) return next(err);

  res.status(err.message === "CORS origin not allowed" ? 403 : 500).json({
    message:
      err.message === "CORS origin not allowed"
        ? "Origin not allowed"
        : "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;

// Local development only.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
