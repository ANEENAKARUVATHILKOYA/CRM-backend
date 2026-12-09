const { body } = require("express-validator");
const registerValidator = [
  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),

  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  body("phone_number")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters"),

  body("confirm_password")
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),

  body("company_name")
    .trim()
    .notEmpty()
    .withMessage("Company name is required"),

  body("industry_type")
    .notEmpty()
    .withMessage("Industry type is required")
    .isIn(["technology", "finance", "healthcare", "retail", "education"])
    .withMessage("Invalid industry type"),

  body("country_region")
    .trim()
    .notEmpty()
    .withMessage("Country/Region is required"),

  body("role")
    .notEmpty()
    .withMessage("Role is required")
    .isIn(["manager", "sales", "marketing", "support"])
    .withMessage("Invalid role"),
];

module.exports = registerValidator;
