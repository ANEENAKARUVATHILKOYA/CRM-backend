const { body } = require("express-validator");

const createLeadValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),

  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),

  body("phone_number")
    .optional({ values: "falsy" })
    .trim(),

  body("job_title")
    .optional({ values: "falsy" })
    .trim(),

  body("contact_owner_id")
    .notEmpty()
    .withMessage("Contact owner is required")
    .isInt({ min: 1 })
    .withMessage("Invalid contact owner"),

  body("lead_status")
    .optional()
    .isIn(["new", "contacted", "qualified", "lost"])
    .withMessage("Invalid lead status"),

  body("products")
    .optional({ values: "falsy" })
    .trim(),

  body("company")
    .optional({ values: "falsy" })
    .trim(),

  body("city")
    .optional({ values: "falsy" })
    .trim(),
];


const updateLeadValidator = [
  body("email")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Email cannot be empty")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("first_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("First name cannot be empty"),

  body("last_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Last name cannot be empty"),

  body("phone_number").optional({ values: "falsy" }).trim(),
  body("job_title").optional({ values: "falsy" }).trim(),

  body("contact_owner_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Invalid contact owner"),

  body("lead_status")
    .optional()
    .isIn(["new", "contacted", "qualified", "lost"])
    .withMessage("Invalid lead status"),

  body("products").optional({ values: "falsy" }).trim(),
  body("company").optional({ values: "falsy" }).trim(),
  body("city").optional({ values: "falsy" }).trim(),
];

module.exports = {
  createLeadValidator,
  updateLeadValidator,
};

module.exports = {
  createLeadValidator,
  updateLeadValidator
};