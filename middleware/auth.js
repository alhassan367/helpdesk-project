import jwt from "jsonwebtoken";
import { User } from "../database/models/user.js";

export const auth = async (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ message: "No authorization header" });
  }

  // Expect: "Bearer <token>"
  const token = authHeader.split(" ")[1]?.trim();

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Verifying with secret:", process.env.JWT_SECRET);
    console.log("AUTH HEADER:", authHeader);
    console.log("TOKEN:", token);


    const user = await User.findOne({ where: { id: decoded.id } });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.status(401).json({ message: "Token is not valid" });
  }
};
 