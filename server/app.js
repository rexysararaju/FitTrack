import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import hpp from "hpp";
//import mongoSanitize from "express-mongo-sanitize";
import morgan from "morgan";
import adminRoutes from "./routes/adminRoutes.js";

import authRoutes from "./routes/authRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";
import templateRoutes from "./routes/templateRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import { errorHandler } from "./middleware/errorMiddleware.js";
import { logger } from "./middleware/logger.js";
import cookieParser from "cookie-parser"; // this is to parse cookies and store refresh tokens


dotenv.config();



const app = express();

// ---------------------
// GLOBAL MIDDLEWARE
// ---------------------
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend
    credentials: true,               // allow cookies
  })
);

app.use(cookieParser()); // ✅ ADD THIS LINE TO PARSE COOKIES (The position of this line matters)

app.use(logger);

// ---------------------
// SECURITY MIDDLEWARE
// ---------------------
app.use(helmet());
//app.use(mongoSanitize());
app.use(hpp());
app.use(morgan("dev"));
app.disable("x-powered-by");

// ---------------------
// RATE LIMITING
// ---------------------
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});
app.use("/api", apiLimiter);

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 2,
});
app.use("/api/auth/login", loginLimiter);

// ---------------------
// ROUTES
// ---------------------
app.get("/", (req, res) => {
  res.send("Fitory backend is running ✅");
});

app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// ---------------------
// ERROR HANDLER (LAST)
// ---------------------
app.use(errorHandler);

export default app;
