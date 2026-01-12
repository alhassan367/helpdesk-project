import { User } from "./user.js";
import { Issue } from "./issue.js";
import { Comment } from "./comment.js";
// Building Associations

// A User can report many Issues
User.hasMany(Issue, { foreignKey: "userId", as: "ReportedIssues", onDelete: "CASCADE" });
Issue.belongsTo(User, { foreignKey: "userId", as: "Reporter", onDelete: "CASCADE" });

// A User can be assigned as a Handler for many Issues
User.hasMany(Issue, { foreignKey: "handlerId", as: "HandledIssues", onDelete: "SET NULL" });
Issue.belongsTo(User, { foreignKey: "handlerId", as: "Handler", onDelete: "SET NULL" });

// A User can write many Comments
User.hasMany(Comment, { foreignKey: "userId", as: "Comments", onDelete: "CASCADE" });
Comment.belongsTo(User, { foreignKey: "userId", as: "Author", onDelete: "CASCADE" });

// An Issue can have many Comments
Issue.hasMany(Comment, { foreignKey: "issueId", as: "Comments", onDelete: "CASCADE" });
Comment.belongsTo(Issue, { foreignKey: "issueId", as: "Issue", onDelete: "CASCADE" });

export {
  User,
  Issue,
  Comment
};