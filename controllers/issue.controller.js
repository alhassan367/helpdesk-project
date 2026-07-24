import { Issue } from "../database/models/issue.js";
import { User } from "../database/models/user.js";
import { Comment } from "../database/models/comment.js";
import { issueSchema, updateIssueSchema } from "../schema/issue.schema.js";

// creating new issue
export const createIssue = async (req, res) => {
  try {
    const { error, value } = issueSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const userId = req.user.id; // set by auth middleware

    const issue = await Issue.create({ ...value, userId });

    return res.status(201).json({ message: "Issue created successfully", issue });
  } catch (error) { console.error("Error creating issue:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Getting all Issues ( with optional filters )
export const getIssues = async (req, res) => {
  try {
    const { status, priority, category } = req.query;
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (category) where.category = category;

    if (req.user.role === "user") {
      where.userId = req.user.id; // 👈 ONLY this user's issues
    }

    const issues = await Issue.findAll({
      where,
      include: [
        { model: User, as: "Reporter", attributes: ["id","name", "role"] },
        { model: User, as: "Handler", attributes: ["id","name", "role"] },
        { model: Comment, as: "Comments" }
      ],
      order: [["createdAt", "DESC"]]
    });
    return res.status(200).json({ issues});
  } catch (error) {
    console.error("Error fetching issues:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Getting single issue by ID
export const getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findOne({ where : {id: req.params.id} }, {
      include: [
        { model: User, as: "Reporter", attributes: ["name", "role"] },
        { model: User, as: "Handler", attributes: ["name", "role"] },
        { model: Comment, as: "Comments", include: [{ model: User, as: "Author", attributes: ["name", "role"] }] }
      ]
    });
    if (!issue) {
        return res.status(404).json({message: "Issue not found"});
    } 
        return res.status(200).json({ issue });
  } catch (error) {
     console.error("Error fetching issue:", error);
     return res.status(500).json({ message: "Internal server error" });
  }
};

// Update issue
export const updateIssue = async (req, res) => {
  try {
    const {  error, value } = updateIssueSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const issue = await Issue.findOne({ where: { id: req.params.id} });
    if (!issue) {
        return res.status(404).json({ message: "Issue not found"});
    }

    // 
    await issue.update(value);
    return res. status(200).json({message: "Issue updated successfully", issue });
  } catch (error) {
        console.error("Error updating issue:", error);
        return res.status(500).json({ message: "Internal server error" });
    
  }
};

export const assignIssue = async (req, res) => {
  try {
    const { handlerId } = req.body;
    if (!handlerId) {
        return res.status(400).json({message: "Handler ID is required"});
    }
    // finding issue
    const issue = await Issue.findOne({ where: { id: req.params.id} });
    if (!issue) {
        return res.status(404).json({message: "Issue not found"});
    }
    // finding hander
    const handler = await User.findOne({ where: { id: handlerId }});
    if (!handler || (handler.role !== "handler" && handler.role !== "admin")) {
      return res.status(400).json({ message: "Invalid handler" });
    }
    // Assinging handler and update status if needed
    issue.handlerId = handlerId;
    if (issue.status === "open") {
      issue.status = "in progress";
    }
    
    await issue.save();
    return res.status(200).json({message: "Issue assigned successfully", issue});
  } catch (error) {
        console.error("Error assiging issue:", error);
        return res.status(500).json({ message: "Internal server error" });
  }
};
// delete an issue
export const deleteIssue = async (req, res) => {
  try {
    const {id} = req.params;
    // finding an issue using ID
    const issue = await Issue.findOne({ where : {id} });
    if (!issue) {
        return res.status(404).json({message: "Issue not found"});
    }
    // totally delete issue
    await issue.destroy();
    return res.status(200).json({message: "Issue deleted successfully"});
  } catch (error) {
        console.error("Error deleting issue:", error);
        return res.status(500).json({ message: "Internal server error" });
  }
};
