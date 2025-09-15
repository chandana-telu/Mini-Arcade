const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET;

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  console.log("Auth header:", authHeader); // ✅ log header

  const token = authHeader && authHeader.split(" ")[1];
  console.log("Extracted token:", token); // ✅ log token

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    console.log("Decoded token:", decoded); // ✅ log decoded info
    req.user = decoded;
    next();
  } catch (err) {
    console.error("Token verification error:", err); // ✅ log error
    return res.status(403).json({ message: "Invalid token." });
  }
};


module.exports = authenticateToken;
