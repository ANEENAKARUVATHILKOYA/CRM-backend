const express = require("express");
const router = express.Router();

const {
  authenticateUser,
  authorizeRoles,
} = require("../../../../middlewares/auth.middleware");
const taskController = require("../controllers/task.controller");
const { validateTask,validateUpdateTask,} = require("../validators/task.validator");

// Create task
router.post(
  "/:relatedType/:relatedId/tasks",
 authenticateUser,
  validateTask,
  taskController.createTask
);

// Get tasks
router.get(
  "/:relatedType/:relatedId/tasks",
 authenticateUser,
  taskController.getTasks
);

// Update task
router.put(
  "/tasks/:taskId",
  authenticateUser,
  taskController.updateTask
);

router.put(
  "/tasks/:taskId",
  authenticateUser,
  validateUpdateTask,
  taskController.updateTask
);

router.delete(
  "/tasks/:taskId",
  authenticateUser,
  taskController.deleteTask
);

module.exports = router;
