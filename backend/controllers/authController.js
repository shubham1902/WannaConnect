const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const register = async (req, res) => {
  try {
    // 1. req.body se data nikalna
    const { name, email, password } = req.body;

    // 2. Database check (await User.findOne({ email }))
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. Password hash (await bcrypt.hash(password, 10))
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. User save (await User.create({ ... }))
    const newUser = await User.create({ name, email, password: hashedPassword });
    // 5. Response bhejna (res.status(201).json({ ... }))
    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  // Implementation for login logic
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (isPasswordValid) {
        const token = jwt.sign(
  { userId: existingUser._id }, // 1. Token ke andar ka data
  process.env.JWT_SECRET,       // 2. Secret key (.env file se)
  { expiresIn: "1d" }           // 3. 1 din baad expire hoga
);
      return res.status(200).json({ message: "Login successful", token });
    }
    else {
      return res.status(400).json({ message: "Invalid password" });
    }
  }
  if (!existingUser) {
    return res.status(400).json({ message: "User does not exist" });
  }
}
const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId; // Get user ID from the decoded token
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = { register , login, getProfile};