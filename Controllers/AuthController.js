const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const Auth = require("../Models/authModel.js");

// ================= REGISTER =================

exports.Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const user = await Auth.findOne({ email });

    if (user) {
      return res.status(409).json({
        message: "This email is already in use",
        success: false,
      });
    }

    // Hash Password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create Account
    const account = await Auth.create({
      name,
      email,
      password: hashPassword,
    });

    res.status(201).json({
      message: "Account created successfully",
      success: true,
      data: account,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

// ================= LOGIN =================

exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find User
    const user = await Auth.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    // Compare Password
    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
      return res.status(401).json({
        message: "Invalid Password",
        success: false,
      });
    }

    // Generate JWT Token
    const token = jwt.sign({ id: user._id }, process.env.MY_KEY,{ expiresIn: "7d" }
    );

   res.status(200).json({message: "Login Successfully",token,name: user.name,success: true,
});

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};