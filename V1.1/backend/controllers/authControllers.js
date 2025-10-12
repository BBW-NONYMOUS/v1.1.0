import User from "../models/user.js";
import bcrypt from "bcryptjs";

// 🧾 Signup
export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: "Signup successful", user });
  } catch (error) {
    res.status(500).json({ message: "Signup error", error });
  }
};

// 🔓 Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // Update status to Active
    user.status = "Active";
    await user.save();

    res.json({ message: "Login successful", user });
  } catch (error) {
    res.status(500).json({ message: "Login error", error });
  }
};
