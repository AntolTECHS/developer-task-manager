require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/tasks", require("./Routes/taskRoutes"));

// Serve React frontend build
const buildPath = path.join(__dirname, "../client/build");
app.use(express.static(buildPath));

// Wildcard route for React Router (works in Express 5)
app.all("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
