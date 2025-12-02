import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are important!" }); // ✅ 400 = bad request
    }

    // Normalize email safely
    const cleanEmail = String(email).toLowerCase(); // ✅ ensures string + lowercase

    // Check if user exists
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(409).json({ message: "User already exists!" }); // ✅ 409 = conflict
    }

    // Create user
    const user = await User.create({
      username,
      email: cleanEmail,
      password,
      loggedIn: false,
    });

    return res.status(201).json({
      message: "User registered",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const cleanEmail = String(email).toLowerCase(); // ✅ normalize safely

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (String(user.password) !== String(password)) {
      // ✅ direct password compare if not hashed or no method
      return res.status(400).json({ message: "Invalid credentials!" });
    }

    return res.status(200).json({
      message: "User logged in",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({
      email,
    });
    if (!user)
      return res.status(404).json({
        message: "User not found!",
      });

    res.status(200).json({
      message: "Logout Successful",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error,
    });
  }
};
export { registerUser, loginUser, logoutUser };
