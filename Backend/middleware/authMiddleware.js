const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const authMiddleware = async (req, res, next) => {
  try {
    // Read JWT from HTTP-only cookie
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        msg: "Unauthorized. Please login first.",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY
    );

    // Find user in MongoDB
    const user = await User.findById(decoded.id).select(
      "-password"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    req.user = {
      id: user._id,
      role: user.role,
    };

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      msg: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;