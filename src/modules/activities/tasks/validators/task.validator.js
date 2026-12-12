const { body, validationResult } = require("express-validator");

const validateTask = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Task name is required"),

  body("due_date")
    .notEmpty()
    .withMessage("Due date is required")
    .isISO8601()
    .withMessage("Invalid due date"),

  body("type")
    .isIn(["To-Do", "Call", "Email", "Meeting"])
    .withMessage("Invalid task type"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High", "Critical"])
    .withMessage("Invalid task priority"),

  body("assigned_to_id")
    .isInt({ min: 1 })
    .withMessage("Valid assigned user ID is required"),

  body("time")
    .optional({ values: "falsy" })
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid task time"),

  body("note")
    .optional()
    .isString()
    .withMessage("Task note must be text"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },
];



const validateUpdateTask = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Task name cannot be empty"),

  body("due_date")
    .optional()
    .isISO8601()
    .withMessage("Invalid due date"),

  body("type")
    .optional()
    .isIn(["To-Do", "Call", "Email", "Meeting"])
    .withMessage("Invalid task type"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High", "Critical"])
    .withMessage("Invalid task priority"),

  body("assigned_to_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Invalid assigned user ID"),

  body("time")
    .optional({ values: "falsy" })
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid task time"),

  body("note")
    .optional()
    .isString()
    .withMessage("Task note must be text"),

  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Completed must be true or false"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },
];

module.exports ={
    validateTask,
    validateUpdateTask
} 
