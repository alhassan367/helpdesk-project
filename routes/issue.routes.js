import express from "express";
import {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  assignIssue,
  deleteIssue
} from "../controllers/issue.controller.js";

import { validateRequest } from "../middleware/validateRequest.js";
import { issueSchema, updateIssueSchema } from "../schema/issue.schema.js";
import { auth } from "../middleware/auth.js";
import { authorize } from "../middleware/roles.js";
import { checkOwnership } from "../middleware/ownership.js";
import { Issue } from "../database/models/issue.js";

const router = express.Router();

router.post("/", auth, validateRequest(issueSchema), createIssue);
router.get("/", auth, getIssues);
router.get("/:id", auth, getIssueById);
router.put("/:id", auth, authorize("admin", "handler"), validateRequest(updateIssueSchema), updateIssue);
router.put("/:id/assign", auth, authorize("admin", "handler"), assignIssue);
router.delete("/:id", auth, checkOwnership(Issue), deleteIssue);

export default router;