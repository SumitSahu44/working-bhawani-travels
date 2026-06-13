const userModel = require("../Models/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
const register = async (req, res) => {
  const { username, email, password, number } = req.body;
  let user = await userModel.findOne({ email });
  if (user) return res.status(400).send("User already registered");

  const hash = await bcrypt.hash(password, 10);
  const createdUser = await userModel.create({ username, email, password: hash, number });

  const token = jwt.sign({ email }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });
  res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production", // true only in production
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // lax for localhost
  maxAge: 24 * 60 * 60 * 1000 // optional: 1 day
});

  res.status(201).json({ user: createdUser });
};

// Login
const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) return res.status(400).send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).send("Invalid credentials");

  const token = jwt.sign({ email }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });
 res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production", // true only in production
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // lax for localhost
  maxAge: 24 * 60 * 60 * 1000 // optional: 1 day
});

  res.status(200).json({ message: "Admin authenticated successfully" });
};

// Logout
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
  });
  res.status(200).json({ message: "Admin logged out successfully ✅" });
};

// Check Auth
const check = (req, res) => {
 res.status(200).json({ authenticated: true, email: req.user.email });
};

module.exports = { register, login, logout, check };
