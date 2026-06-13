const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const adminRoutes = require("./Routes/AdminRoute");
const userRoutes = require("./Routes/UserRoute");
const userAuth = require("./Routes/UserAuth");

dotenv.config();
const app = express();

app.use(cookieParser());
app.use(express.json());

// ✅ Correct CORS setup
const allowedOrigins = [
  "http://localhost:5173",
  "https://bhawani-travels.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// ✅ Routes
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/auth", userAuth);

// ✅ MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
