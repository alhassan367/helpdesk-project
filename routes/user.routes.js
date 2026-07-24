import express from "express";
import { register, login, getUsers, getMe, deleteUser } from "../controllers/user.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { registerSchema, loginSchema } from "../schema/user.schema.js";
import { auth } from "../middleware/auth.js";
import { authorize } from "../middleware/roles.js";

const router = express.Router();

router.post("/register", validateRequest(registerSchema), register);
router.post("/login", validateRequest(loginSchema), login);
router.get("/me", auth, getMe); // current user
router.get("/", auth, authorize("admin"), getUsers); // admin only
router.delete("/:id", auth, authorize("admin"), deleteUser);

export default router;