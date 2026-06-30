// src/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import prisma from "../src/config/prisma.js";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.route.js";
import doctorRoutes from "./modules/doctors/doctor.routes.js";
import patientRoutes from "./modules/patients/patient.routes.js";
import adminRoutes from "./modules/admin/admin.routes.js";
import appointmentRoutes from "./modules/appointments/appointment.routes.js";
// import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ====================== Middlewares ======================
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ====================== Routes ======================
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/doctor", doctorRoutes);
app.use("/patient", patientRoutes);
app.use("/admin", adminRoutes);
app.use("/appointment", appointmentRoutes);

// Route تست
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 server of appointment is active",
    version: "1.0.0",
  });
});

// ====================== 404 Handler ======================
// ←←← این قسمت رو اصلاح کردیم
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "not found of url",
  });
});

// ====================== Error Handler ======================
// app.use(errorHandler);

// ====================== Start Server ======================
const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("✅connected to PostgreSQL");

    app.listen(PORT, () => {
      console.log(`🚀 server is running on ${PORT}`);
      console.log(`📍 address: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ error of connect to database:", error);
    process.exit(1);
  }
};

startServer();

// Graceful Shutdown
process.on("SIGINT", async () => {
  console.log("\n⛔ is going to turn off ...");
  await prisma.$disconnect();
  process.exit(0);
});
