const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const validateUser = require("../services/userValidation");

const register = async (req, res) => {
  try {
    // Validation
    const validation = await validateUser(req.body);

    if (!validation.success) {
      return res.status(400).send(validation);
    }

    let {
      name,
      email,
      password,
      phone,
      role
    } = req.body;

    // Check Existing User
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).send({
        success: false,
        msg: "User already exists"
      });
    }

    // Hash Password
    password = await bcrypt.hash(password, 10);

    // Profile Image
    let profileImage = "";

    if (req.file) {
      profileImage = `/uploads/users/${req.file.filename}`;
    }

    // Create User
    const newUser = await User.create({
      name,
      email,
      password,
      phone,
      role,
      profileImage
    });

    // Generate Token
    const token = jwt.sign(
      {
        id: newUser._id,
        role: newUser.role,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "2h",
      }
    );

    res.status(201).send({
      success: true,
      msg: "Registration Successful",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).send({
      success: false,
      msg: "Server Error",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find User
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).send({
        success: false,
        msg: "Invalid Email",
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.status(400).send({
        success: false,
        msg: "Invalid Password",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: existingUser._id,
        role: existingUser.role,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "2h",
      }
    );

    res.status(200).send({
      success: true,
      msg: "Login Successful",
      token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
        profileImage: existingUser.profileImage,
      },
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).send({
      success: false,
      msg: "Server Error",
    });
  }
};

const getUserInfo = async (req, res) => {
  try {
    const loggedUser = await User.findById(
      req.user.id,
      {
        password: 0,
        __v: 0,
      }
    );

    if (!loggedUser) {
      return res.status(404).send({
        success: false,
        msg: "User not found",
      });
    }

    const userData = loggedUser.toObject();

    if (userData.profileImage) {
      userData.profileImage =
        `http://localhost:7005${userData.profileImage}`;
    }

    res.status(200).send({
      success: true,
      loggedUser: userData,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).send({
      success: false,
      msg: "Server Error",
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find(
      {},
      {
        password: 0,
        __v: 0,
      }
    );

    res.status(200).send({
      success: true,
      users,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).send({
      success: false,
      msg: "Server Error",
    });
  }
};

module.exports = {
  register,
  login,
  getUserInfo,
  getAllUsers,
};