import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashed
    });

    res.json({ message: "User registered successfully", userId: newUser._id });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Error registering user" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const accessToken = jwt.sign(
      { 
        sub: user._id.toString(),  // Standard JWT claim for subject (user ID)
        id: user._id.toString(),     // Keep for backward compatibility
        email: user.email,           // Include email in token
        name: user.name             // Include name in token
      },
      process.env.JWT_SECRET || "fallback-secret-key",
      { expiresIn: "1h" }
    );

    res.cookie("token", accessToken, {
      httpOnly: true,
      signed: true,
      secure: false,
      sameSite: "lax",
      maxAge: 3600000
    });

    res.json({
      accessToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login error" });
  }
});

// REFRESH TOKEN
router.post("/refresh", async (req, res) => {
  try {
    const token = req.signedCookies?.token;
    
    // If no token, return success with null (user not logged in)
    if (!token) {
      return res.status(200).json({ 
        accessToken: null,
        user: null 
      });
    }

    // Verify the existing token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret-key");
    
    // Fetch user from database (support both 'sub' and 'id' for backward compatibility)
    const userId = decoded.sub || decoded.id;
    const user = await User.findById(userId);
    if (!user) {
      // User not found, clear cookie and return null
      res.clearCookie("token");
      return res.status(200).json({ 
        accessToken: null,
        user: null 
      });
    }
    
    // Generate new token
    const accessToken = jwt.sign(
      { 
        sub: user._id.toString(),  // Standard JWT claim for subject (user ID)
        id: user._id.toString(),   // Keep for backward compatibility
        email: user.email,          // Include email in token
        name: user.name            // Include name in token
      },
      process.env.JWT_SECRET || "fallback-secret-key",
      { expiresIn: "1h" }
    );

    res.cookie("token", accessToken, {
      httpOnly: true,
      signed: true,
      secure: false,
      sameSite: "lax",
      maxAge: 3600000
    });

    res.json({
      accessToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    // Token invalid or expired, clear cookie and return null
    console.error("Refresh error:", error);
    res.clearCookie("token");
    res.status(200).json({ 
      accessToken: null,
      user: null 
    });
  }
});

// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

export default router;
