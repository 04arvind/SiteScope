import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import websiteRoutes from "./routes/website.js";

// Load environment variables
dotenv.config();

const app = express();

//  Middleware
app.use(cors());               
app.use(express.json());

//  Routes
app.use("/api/websites", websiteRoutes); // All website routes under /api/websites

//  Default route
app.get("/", (req, res) => {
  res.send("Web Analyzer API is running!");
});

//  Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
