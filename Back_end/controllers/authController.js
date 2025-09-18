const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET || "mysecret";

// ================== REGISTER ==================
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1️⃣ Check if username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername)
      return res.status(400).json({ message: "Username already exists" });

    // 2️⃣ Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail)
      return res.status(400).json({ message: "Email already exists" });

    // 3️⃣ Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create and save the user
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    // 5️⃣ Generate JWT token (NEW CODE)
    const token = jwt.sign(
      { id: user._id, username: user.username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    // 6️⃣ Respond with success AND token (UPDATED)
    res.status(201).json({ 
      message: "User registered successfully", 
      token, 
      username: user.username 
    });

  } catch (err) {
    console.error(err);

    // 7️⃣ Handle unexpected duplicate key errors
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }

    res.status(500).json({ message: "Server error", err });
  }
};

// ================== LOGIN ==================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user by email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // 2️⃣ Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid credentials" });

    // 3️⃣ Create JWT token including username
    const token = jwt.sign(
      { id: user._id, username: user.username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ token, username: user.username, message: "Login successful" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", err });
  }
};