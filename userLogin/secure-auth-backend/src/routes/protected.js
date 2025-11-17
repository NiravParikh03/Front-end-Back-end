import express from "express";
import verifyAuth from "../middleware/verifyAuth.js";

const router = express.Router();

router.get("/data", verifyAuth, (req, res) => {
  res.json({
    message: "Secure data accessed",
    user: req.user
  });
});

router.get("/profile", verifyAuth, (req, res) => {
  res.json({
    message: "Profile retrieved successfully",
    user: req.user
  });
});

export default router;
