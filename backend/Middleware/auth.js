const jwt = require("jsonwebtoken");

function isAuthenticated(req, res, next) {
  try {
    const token = req.cookies?.token;

    if (!token) {
      console.log("🚫 No token found in cookies");
      return res.status(401).json({ success: false, message: "Access Denied" });
    }

    const verifiedUser = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = verifiedUser;
    next();
  } catch (err) {
    console.error("JWT error:", err.message);
    return res.status(401).json({ success: false, message: "Invalid Token" });
  }
}

module.exports = isAuthenticated;
