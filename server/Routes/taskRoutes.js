const express = require("express");
const {
  createTask,
  getMyTasks,
  getAllTasks,
  deleteTask,   // 👈 import delete
} = require("../controllers/taskController");
const { protect, authorize } = require("../middleware/auth");
const router = express.Router();

router.post("/", protect, createTask);
router.get("/me", protect, getMyTasks);
router.get("/all", protect, authorize(["admin"]), getAllTasks);

// 👇 Add this delete route
router.delete("/:id", protect, deleteTask);

module.exports = router;
