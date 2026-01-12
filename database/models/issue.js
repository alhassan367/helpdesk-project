import { DataTypes }  from "sequelize";
import { sequelize } from "../../config/dbConnect.js";

export const Issue = sequelize.define("Issue", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium',
  },
  status: {
    type: DataTypes.ENUM('open', 'in progress', 'resolved', 'closed'),
    defaultValue: 'open',
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  handlerId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  }
  }, {
  timestamps: true
});
