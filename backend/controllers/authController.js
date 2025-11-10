import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ✅ Hardcoded admin account
const ADMIN_EMAIL = "admin@rental.com";
const ADMIN_PASSWORD = "admin123";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password });
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
      role: "user", // ✅ mark normal users
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  // ✅ 1. Check for hardcoded admin login first
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({
      _id: "admin123",
      name: "Admin",
      email: ADMIN_EMAIL,
      token: generateToken("admin123"),
      role: "admin", // ✅ mark as admin
    });
  }

  try {
    // ✅ 2. Then check for normal user login in MongoDB
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
        role: "user",
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
