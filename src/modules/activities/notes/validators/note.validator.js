
const { body, validationResult } = require("express-validator");

const validateNote = [
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Note text is required"),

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

module.exports = validateNote;
