const { body, validationResult } = require("express-validator");

const validateMeeting = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Meeting title is required"),

  body("date")
    .notEmpty()
    .withMessage("Meeting date is required")
    .isISO8601()
    .withMessage("Invalid meeting date"),

  body("start_time")
    .notEmpty()
    .withMessage("Start time is required")
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid start time"),

  body("end_time")
    .notEmpty()
    .withMessage("End time is required")
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid end time"),

  body("location")
    .optional()
    .isString()
    .withMessage("Location must be text"),

  body("assigned_to_id")
    .notEmpty()
    .withMessage("Assigned user is required")
    .isInt({ min: 1 })
    .withMessage("Invalid assigned user"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be text"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    // Ensure end time is later than start time
    if (req.body.start_time >= req.body.end_time) {
      return res.status(400).json({
        success: false,
        message: "Meeting end time must be later than start time",
      });
    }

    next();
  },
];

const validateUpdateMeeting = [
  body("title").optional().trim().notEmpty()
    .withMessage("Meeting title cannot be empty"),

  body("date").optional().isISO8601()
    .withMessage("Invalid meeting date"),

  body("start_time").optional()
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid start time"),

  body("end_time").optional()
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid end time"),

  body("location").optional().isString()
    .withMessage("Location must be text"),

  body("assigned_to_id").optional().isInt({ min: 1 })
    .withMessage("Invalid assigned user"),

  body("description").optional().isString()
    .withMessage("Description must be text"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const startTime = req.body.start_time;
    const endTime = req.body.end_time;

    if (startTime && endTime && startTime >= endTime) {
      return res.status(400).json({
        success: false,
        message: "Meeting end time must be later than start time",
      });
    }

    next();
  },
];

module.exports = {
  validateMeeting,
  validateUpdateMeeting,
};
