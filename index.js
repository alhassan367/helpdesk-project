import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors"; // joining front and backend

import { sequelize } from "./config/dbConnect.js";
import userRoutes from "./routes/user.routes.js";
import issueRoutes from "./routes/issue.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import "./database/models/index.js";

const app = express();
const port = process.env.PORT || 5500;

// Enable CORS for your React frontend
app.use(cors({
  origin: "http://localhost:5173",   // React dev server
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true                  // allow cookies/auth headers if needed
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", userRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/comments", commentRoutes);


const StartServer = async(req, res)=>{
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully.");
        app.listen(port,() =>{
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (error) {
        console.log("Database connection failed:", error);
    }
};
StartServer();
