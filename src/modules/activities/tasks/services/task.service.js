
const { Task } = require("../models");
const { User } = require("../../../users/models");
const { Company } = require("../../../companies/models");
const { Lead } = require("../../../leads/models");
const { Deal } = require("../../../deals/models");
const { Ticket } = require("../../../tickets/models");

const relatedModels = {
  company: Company,
  lead: Lead,
  deal: Deal,
  ticket: Ticket,
};

// Validate the related record
const validateRelatedRecord = async (relatedType, relatedId) => {
  const Model = relatedModels[relatedType];

  if (!Model) {
    const error = new Error("Invalid related record type");
    error.statusCode = 400;
    throw error;
  }

  const record = await Model.findByPk(relatedId);

  if (!record) {
    const error = new Error(`${relatedType} not found`);
    error.statusCode = 404;
    throw error;
  }
};

// Validate assigned user
const validateAssignedUser = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error("Assigned user not found");
    error.statusCode = 404;
    throw error;
  }
};

// Create task
const createTask = async (taskData, userId) => {
  await validateRelatedRecord(
    taskData.related_type,
    taskData.related_id
  );

  await validateAssignedUser(taskData.assigned_to_id);

  return await Task.create({
    name: taskData.name,
    due_date: taskData.due_date,
    time: taskData.time || null,
    type: taskData.type,
    priority: taskData.priority,
    assigned_to_id: taskData.assigned_to_id,
    note: taskData.note || null,
    completed: false,
    related_type: taskData.related_type,
    related_id: taskData.related_id,
    created_by_id: userId,
  });
};

// Get tasks for a related record
const getTasksByRelatedRecord = async (relatedType, relatedId) => {
  await validateRelatedRecord(relatedType, relatedId);

  return await Task.findAll({
    where: {
      related_type: relatedType,
      related_id: relatedId,
    },
    order: [["created_at", "DESC"]],
  });
};

const updateTask = async (taskId, updateData, userId) => {
  const task = await Task.findByPk(taskId);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the creator or assigned user can update the task
  if (
    task.created_by_id !== userId &&
    task.assigned_to_id !== userId
  ) {
    const error = new Error("You are not authorized to update this task");
    error.statusCode = 403;
    throw error;
  }

  if (updateData.assigned_to_id !== undefined) {
    await validateAssignedUser(updateData.assigned_to_id);
  }

  const allowedFields = [
    "name",
    "due_date",
    "time",
    "type",
    "priority",
    "assigned_to_id",
    "note",
    "completed",
  ];

  const filteredData = {};

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field];
    }
  });

  await task.update(filteredData);

  return task;
};


const deleteTask = async (taskId, userId) => {
  const task = await Task.findByPk(taskId);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the creator or assigned user can delete the task
  if (
    task.created_by_id !== userId &&
    task.assigned_to_id !== userId
  ) {
    const error = new Error("You are not authorized to delete this task");
    error.statusCode = 403;
    throw error;
  }

  await task.destroy();

  return true;
};


module.exports = {
  createTask,
  updateTask,
  deleteTask,
  getTasksByRelatedRecord,
  validateRelatedRecord,
  validateAssignedUser,
};
