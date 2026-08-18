require("dotenv").config();

const express = require("express");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const cookieParser = require("cookie-parser");
const passport = require("./config/passport");
const http = require("http");
const { Server } = require("socket.io");
const { initializeMessageSocket } = require("./socket/messageSocket");
const { connectDatabase } = require("./config/database");
const { cors, corsOptions, socketCorsOptions } = require("./config/cors");
const { registerRoutes } = require("./routes");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// Fail fast if critical secrets are missing
if (!process.env.SESSION_SECRET) {
  console.error("❌ SESSION_SECRET is not set. Refusing to start.");
  process.exit(1);
}

const app = express();

// Security headers — disable HSTS in dev (HSTS over HTTP causes ERR_CONNECTION_RESET)
app.use(helmet({
  hsts: process.env.NODE_ENV === 'production'
    ? { maxAge: 31536000, includeSubDomains: true, preload: true }
    : false,
}));

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

connectDatabase();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.ATLAS_DB, touchAfter: 24 * 3600 }),
  cookie: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
}));

app.use(passport.initialize());
app.use(passport.session());

// Rate limiting — auth endpoints only (brute-force protection)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many attempts, please try again in 15 minutes." },
});
app.use("/api/users/login", authLimiter);
app.use("/api/users/signup", authLimiter);
app.use("/api/admin/login", authLimiter);

registerRoutes(app);

app.get("/health", (req, res) => res.json({ status: "ok", env: process.env.NODE_ENV }));

app.use((req, res) => {
  res.status(404).json({ error: `${req.method} ${req.path} not found` });
});

app.use((err, req, res, next) => {
  console.error("❌", err.message);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: socketCorsOptions,
  pingTimeout: 60000,
  pingInterval: 25000,
});

initializeMessageSocket(io);
app.set("io", io);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV || "development"}]`);
});
