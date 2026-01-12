import { Comment } from "../database/models/comment.js";
import { Issue } from "../database/models/issue.js";
import { User } from "../database/models/user.js";
import { commentSchema } from "../schema/comment.schema.js";

// Adding a comment
export const addComment = async (req, res) => {
  try {
    const { error,value } = commentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // Ensure issue exists
    const issue = await Issue.findOne({ where: { id: value.issueId } });
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    // Create comment (attach userId from auth middleware)
    const comment = await Comment.create({
      text: value.text,
      issueId: value.issueId,
      userId: req.user.id,
      attachmentUrl: value.attachmentUrl,
      fileType: value.fileType
    });

    // Fetch full comment with author info
    const fullComment = await Comment.findOne({
      where: { id: comment.id },
      include: [{ model: User, as: "Author", attributes: ["id", "name", "role"] }]
    });
    return res.status(201).json({message: "Comment added successfully", comment: fullComment });
  } catch (error) {
    console.error("Error adding comment:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//Getting all comments for an issue
export const getCommentsByIssue = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      where: { issueId: req.params.issueId },
      include: [{ model: User, as: "Author", attributes: ["id","name", "role"] }],
      order: [["createdAt", "ASC"]]
    });
    return res.status(200).json({ comments });
  } catch (error) {
    console.error("Error fetching comments:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
// Delete a comment
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findOne ({ where: { id: req.params.id } });
    if (!comment) {
      return res.status(404).json({ message: "Comment not found"});
    }

    // Only creator or admin can delete
    if (comment.userId !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json ({ message: "Unauthorized"});
    }

    await comment.destroy();
    return res.status(200).json({ message: "Comment deleted successfully"});
  } catch (error) { 
    console.error("Error deleting comment:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
