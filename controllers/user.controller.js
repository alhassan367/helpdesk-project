import { User } from "../database/models/user.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";

// Register new user
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists"});
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });
    const token = generateToken(user.id, user.role);

    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
      // successful response by the user
    return res.status(201).json({ message: "User registered successfully", user: userResponse });
    } catch(error) {
        console.error("Error registering user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // using email/password to find user if only it exist
    const userExists = await User.findOne({ where: { email } });
    if (!userExists) {
      return res.status(401).json({message: "Invaid email or password" });
    }
    // checking password
    const isMatch = await bcrypt.compare(password, userExists.password);
    if (!isMatch) {
      return res.status(401).json({message: "Incorrect password"});
    }
    const token = generateToken (userExists.id, userExists.role);

    const userResponse = {
      id: userExists.id,
      name: userExists.name,
      email: userExists.email,
      role: userExists.role
    };

    delete userExists.dataValues.password; // Thus removing password from response.

    return res.status(200).json({message: "Login successful", user: userResponse, token});
  } catch (error) {
    console.error("Enter logging in user:", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "name", "role", "email"]
    });
    return res.status(200).json({ users});
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
