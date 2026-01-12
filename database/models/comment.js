import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConnect.js";

export const Comment = sequelize.define('Comment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  text: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  issueId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
  }, {
  timestamps: true
}); 

