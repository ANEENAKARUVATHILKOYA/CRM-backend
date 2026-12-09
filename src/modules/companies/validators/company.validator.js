const { body } = require("express-validator");

const createCompanyValidator = [
  body("company_name")
    .trim()
    .notEmpty()
    .withMessage("Company name is required"),

  body("domain_name")
    .optional({ values: "falsy" })
    .trim(),

  body("company_owner_id")
    .notEmpty()
    .withMessage("Company owner is required")
    .isInt({ min: 1 })
    .withMessage("Invalid company owner"),

  body("industry")
    .trim()
    .notEmpty()
    .withMessage("Industry is required"),

  body("type")
    .trim()
    .notEmpty()
    .withMessage("Company type is required"),

  body("city")
    .trim()
    .notEmpty()
    .withMessage("City is required"),

  body("country_region")
    .trim()
    .notEmpty()
    .withMessage("Country/Region is required"),

  body("number_of_employees")
    .optional({ values: "falsy" })
    .isInt({ min: 0 })
    .withMessage("Number of employees must be zero or greater"),

  body("annual_revenue")
    .optional({ values: "falsy" })
    .isFloat({ min: 0 })
    .withMessage("Annual revenue must be zero or greater"),

  body("phone_number")
    .optional({ values: "falsy" })
    .trim(),

  body("email")
    .optional({ values: "falsy" })
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address"),
];

const updateCompanyValidator = [
  body("company_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Company name cannot be empty"),

  body("domain_name")
    .optional({ values: "null" })
    .trim(),

  body("company_owner_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Invalid company owner"),

  body("industry")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Industry cannot be empty"),

  body("type")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Company type cannot be empty"),

  body("city")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("City cannot be empty"),

  body("country_region")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Country/Region cannot be empty"),

  body("number_of_employees")
    .optional({ values: "null" })
    .isInt({ min: 0 })
    .withMessage("Number of employees must be zero or greater"),

  body("annual_revenue")
    .optional({ values: "null" })
    .isFloat({ min: 0 })
    .withMessage("Annual revenue must be zero or greater"),

  body("phone_number")
    .optional({ values: "null" })
    .trim(),

  body("email")
    .optional({ values: "null" })
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address"),

  body("status")
    .optional()
    .isIn(["active", "inactive"])
    .withMessage("Status must be active or inactive"),
];

module.exports = { createCompanyValidator, updateCompanyValidator };