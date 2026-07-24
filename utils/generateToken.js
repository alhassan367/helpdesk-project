import jwt from "jsonwebtoken";

export const generateToken = (id, role) => {
  const token = jwt.sign(
    { id, role }, // use the function parameters, not user.id
    process.env.JWT_SECRET, { expiresIn: "30d" }
  );
  // console.log("Signing with secret:", process.env.JWT_SECRET);

  return token;
};