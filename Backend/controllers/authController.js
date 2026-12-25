
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const validateUser = require("../services/userValidation");

// Generate JWT
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.SECRET_KEY,
    {
      expiresIn: "2h",
    }
  );
};

// Set HTTP-only cookie
const setTokenCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 2 * 60 * 60 * 1000,
    path: "/",
  });
};

// REGISTER
// REGISTER
const register = async (req, res) => {
  try {
    let { name, email, password, phone, role } = req.body;

    // Validate user data
    const validation = validateUser(
      name,
      email,
      password,
      phone,
      role
    );

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: validation.message,
      });
    }

    name = name.trim();
    email = email.trim().toLowerCase();

    // Prevent public Admin registration
    const allowedRoles = ["JobSeeker", "Employer"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid registration role",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        msg: "User already exists",
      });
    }

    // Hash password
    password = await bcrypt.hash(password, 10);

    // Profile image
    let profileImage = "";

    if (req.file) {
      profileImage = `/uploads/users/${req.file.filename}`;
    }

    // Save user in MongoDB
    const newUser = await User.create({
      name,
      email,
      password,
      phone,
      role,
      profileImage,
    });

    // Generate JWT
    const token = generateToken(newUser);

    // Set HTTP-only cookie
    setTokenCookie(res, token);

    return res.status(201).json({
      success: true,
      msg: "Registration Successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        profileImage: newUser.profileImage,
      },
    });

  } catch (error) {
    console.log("Register Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Server Error",
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Email and password are required",
      });
    }

    email = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(401).json({
        success: false,
        msg: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        msg: "Invalid email or password",
      });
    }

    const token = generateToken(existingUser);

    // Store JWT in HTTP-only cookie
    setTokenCookie(res, token);

    return res.status(200).json({
      success: true,
      msg: "Login Successful",
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
        role: existingUser.role,
        profileImage: existingUser.profileImage,
      },
    });

  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      success: false,
      msg: "Server Error",
    });
  }
};

// GET LOGGED-IN USER
const getUserInfo = async (req, res) => {
  try {
    const loggedUser = await User.findById(req.user.id).select(
      "-password -__v"
    );

    if (!loggedUser) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    const userData = loggedUser.toObject();

    if (userData.profileImage) {
      userData.profileImage =
        `${process.env.SERVER_URL}${userData.profileImage}`;
    }

    return res.status(200).json({
      success: true,
      loggedUser: userData,
    });

  } catch (error) {
    console.log("User Info Error:", error.message);

    return res.status(500).json({
      success: false,
      msg: "Server Error",
    });
  }
};

// GET ALL USERS (ADMIN ONLY)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -__v");

    return res.status(200).json({
      success: true,
      users,
    });

  } catch (error) {
    console.log("Get Users Error:", error.message);

    return res.status(500).json({
      success: false,
      msg: "Server Error",
    });
  }
};

// LOGOUT
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    msg: "Logout Successful",
  });
};

module.exports = {
  register,
  login,
  getUserInfo,
  getAllUsers,
  logout,
};
