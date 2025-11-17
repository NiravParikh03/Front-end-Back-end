import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function verifyAuth(req, res, next) {
  try {
    // Try to get token from Authorization header first (Bearer token)
    let token = null;
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    } else {
      // Fall back to signed cookie
      token = req.signedCookies?.token;
    }

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret-key");
    
    // Fetch user from database (support both 'sub' and 'id' for backward compatibility)
    const userId = decoded.sub || decoded.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    
    // Attach user info to request
    req.user = {
      id: user._id.toString(),
      email: user.email,
      name: user.name
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

