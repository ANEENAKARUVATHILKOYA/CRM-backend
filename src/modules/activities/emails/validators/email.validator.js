const { body, validationResult } = require("express-validator");

const validateEmail = [
  body("recipient")
    .trim()
    .notEmpty()
    .withMessage("Recipient email is required")
    .isEmail()
    .withMessage("Invalid recipient email"),

  body("cc")
    .optional({ values: "falsy" })
    .isString()
    .withMessage("CC must be text"),

  body("bcc")
    .optional({ values: "falsy" })
    .isString()
    .withMessage("BCC must be text"),

  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Email subject is required"),

  body("body")
    .trim()
    .notEmpty()
    .withMessage("Email body is required"),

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

const validateUpdateEmail = [
  body("recipient")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Invalid recipient email"),

  body("cc")
    .optional({ values: "falsy" })
    .isString()
    .withMessage("CC must be text"),

  body("bcc")
    .optional({ values: "falsy" })
    .isString()
    .withMessage("BCC must be text"),

  body("subject")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Email subject cannot be empty"),

  body("body")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Email body cannot be empty"),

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
  validateEmail,
  validateUpdateEmail,
};
