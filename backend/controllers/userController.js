import user from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// User registration
export const register = async (req, res) => {
  const { name, username, password, email, role } = req.body;

  try {
    // Check if user already exists
    const existingUser = await user.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    //add salt to password
    const salt = await bcrypt.genSalt(Number(process.env.SALT));
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a new user
    const newUser = new user({
      name,
      username,
      password: hashedPassword,
      email,
      role,
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// User login
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    // Check if user exists
    const User = await user.findOne({ email });
    if (!User) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Check if password is correct
    const isPasswordValid = await bcrypt.compare(password, User.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: User._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      token,
      user: { id: User._id, username: User.username, email: User.email },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await user.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user by ID
export const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const userData = await user.findById(userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user
export const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const updatedData = req.body;
    const updatedUser = await user.findByIdAndUpdate(userId, updatedData, {
      new: true,
    });
    if (updatedData.password) {
      const salt = await bcrypt.genSalt(Number(process.env.SALT));
      updatedUser.password = await bcrypt.hash(updatedData.password, salt);
    }
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await user.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default {
  getAllUsers,
  getUserById,
  register,
  login,
  updateUser,
  deleteUser,
};
