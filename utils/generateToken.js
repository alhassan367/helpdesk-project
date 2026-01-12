import jwt from "jsonwebtoken";

export const generateToken = (id, role) => {
  const token = jwt.sign(
    { id, role }, // use the function parameters, not user.id
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1d" }
  );

  return token;
};