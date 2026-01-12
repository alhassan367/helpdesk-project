import jwt from "jsonwebtoken";
import { User } from "../database/models/user.js";

 export const auth = async (req, res, next) => {
  const authHeader = req.header("Authorization");
  const token = authHeader && authHeader.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied"});
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    // Fetch user from DB to attach full info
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
    console.error("Auth error:", error);
    return res.status(401).json({ message: "Token is not valid"});
  }
};
 