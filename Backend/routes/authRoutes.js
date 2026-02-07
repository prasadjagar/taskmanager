const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();


// Signup API
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashedPassword
  });

  res.json({ message: "User registered" });
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
  
});

// Login API
router.post("/login", async (req, res) => {
  try {
  const { email, password } = req.body;
     const user = await User.findOne({ email });
  if (!user){return res.status(400).json({ msg: "User not found" });} 

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch){
    return res.status(400).json({ msg: "Invalid password" });
  } 

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
  } catch (error) {
     res.status(500).json({ error: error.message }); 
  }
});
module.exports = router;

