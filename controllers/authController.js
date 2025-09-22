const User = require("../models/user.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// exports.getAllUsers = (req, res) => {
//   res.send("Hello ");
// };

exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const hashpassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    email,
    password: hashpassword,
  });
  if (!newUser)
    return res.status(404).json({ messgae: "Couldn't create a new User" });

  res.json({ message: "User Registered Successfully", id: newUser._id });
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "Credentials not matched" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.json({ message: "Credentials not matched" });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET
  );

  res.json({ message: "Login Successful", token: token });
};

exports.getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }
    res.status(200).json({
      id: req.user._id,
      username: req.user.username,
      // Add any other user details you want to expose
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateProfile = async (req, res) => {};
