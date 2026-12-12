
const { body, validationResult } = require("express-validator");

const validateCall = [
  body("contact")
    .trim()
    .notEmpty()
    .withMessage("Contact name is required"),

  body("outcome")
    .isIn(["Connected", "Busy", "No Answer", "Wrong Number"])
    .withMessage("Invalid call outcome"),

  body("date")
    .notEmpty()
    .withMessage("Call date is required")
    .isISO8601()
    .withMessage("Invalid call date"),

  body("time")
    .notEmpty()
    .withMessage("Call time is required")
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid call time"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be text"),

  body("duration")
    .optional()
    .isString()
    .withMessage("Duration must be text"),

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

const validateUpdateCall = [
  body("contact").optional().trim().notEmpty()
    .withMessage("Contact name cannot be empty"),

  body("outcome").optional()
    .isIn(["Connected", "Busy", "No Answer", "Wrong Number"])
    .withMessage("Invalid call outcome"),

  body("date").optional()
    .isISO8601()
    .withMessage("Invalid call date"),

  body("time").optional()
    .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
    .withMessage("Invalid call time"),

  body("description").optional().isString()
    .withMessage("Description must be text"),

  body("duration").optional().isString()
    .withMessage("Duration must be text"),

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

module.exports = {
  validateCall,
  validateUpdateCall,
};
