const { body } = require("express-validator");

const createDealValidator = [
  body("deal_name")
    .trim()
    .notEmpty()
    .withMessage("Deal name is required"),

  body("deal_stage")
    .notEmpty()
    .withMessage("Deal stage is required")
    .isIn(["new", "qualified", "proposal", "negotiation", "won", "lost"])
    .withMessage("Invalid deal stage"),

  body("associated_lead_id")
    .notEmpty()
    .withMessage("Associated lead is required")
    .isInt({ min: 1 })
    .withMessage("Invalid lead ID"),

  body("amount")
    .notEmpty()
    .withMessage("Amount is required")
    .isFloat({ min: 0 })
    .withMessage("Amount must be a positive number"),

  body("deal_owner_id")
    .notEmpty()
    .withMessage("Deal owner is required")
    .isInt({ min: 1 })
    .withMessage("Invalid deal owner"),

  body("close_date")
    .notEmpty()
    .withMessage("Close date is required")
    .isISO8601()
    .withMessage("Invalid close date"),

  body("priority")
    .notEmpty()
    .withMessage("Priority is required")
    .isIn(["high", "medium", "low"])
    .withMessage("Invalid priority"),
];


const updateDealValidator = [
  body("deal_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Deal name cannot be empty"),

  body("deal_stage")
    .optional()
    .isIn(["new", "qualified", "proposal", "negotiation", "won", "lost"])
    .withMessage("Invalid deal stage"),

  body("associated_lead_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Invalid lead ID"),

  body("amount")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Amount must be a non-negative number"),

  body("deal_owner_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Invalid deal owner"),

  body("close_date")
    .optional()
    .isISO8601()
    .withMessage("Invalid close date"),

  body("priority")
    .optional()
    .isIn(["high", "medium", "low"])
    .withMessage("Invalid priority"),
];

module.exports = {
  createDealValidator,
  updateDealValidator,
};
