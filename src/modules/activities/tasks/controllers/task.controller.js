const taskService = require("../services/task.service");

// Create task
const createTask = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const task = await taskService.createTask(
      {
        ...req.body,
        related_type: relatedType,
        related_id: Number(relatedId),
      },
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Get tasks
const getTasks = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const tasks = await taskService.getTasksByRelatedRecord(
      relatedType,
      Number(relatedId)
    );

    return res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      totalRecords: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};


const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(
      Number(req.params.taskId),
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};


const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(
      Number(req.params.taskId),
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};


module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
