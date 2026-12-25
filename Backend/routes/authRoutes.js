const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getUserInfo,
  getAllUsers,
  logout,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
// Protected routes
router.get("/me", authMiddleware, getUserInfo);

// Admin only
router.get(
  "/all",
  authMiddleware,
  authorizeRoles("Admin"),
  getAllUsers
);

module.exports = router;