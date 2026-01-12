import express from "express";
import { addComment, getCommentsByIssue, deleteComment } from "../controllers/comment.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { commentSchema } from "../schema/comment.schema.js";
import { auth } from "../middleware/auth.js";
import { checkOwnership } from "../middleware/ownership.js";
import { Comment } from "../database/models/comment.js";

const router = express.Router();

router.post("/", auth, validateRequest(commentSchema), addComment);
router.get("/issue/:issueId", auth, getCommentsByIssue);
router.delete("/:id", auth, checkOwnership(Comment), deleteComment);

export default router;