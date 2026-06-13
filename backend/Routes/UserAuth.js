const express = require("express");
const { register, login, logout, check } = require("../Controllers/UserAuthController");
const isAuthenticated = require("../Middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// ✅ This route checks login status
router.get("/check", isAuthenticated, check);

module.exports = router;
