const { body, param } = require("express-validator");

const ticketStatusOptions = [
  "new",
  "waiting_on_us",
  "waiting_on_contact",
  "closed",
];

const sourceOptions = ["chat", "email", "phone"];

const priorityOptions = ["low", "medium", "high", "critical"];

const createTicketValidator = [
  body("ticket_name")
    .trim()
    .notEmpty()
    .withMessage("Ticket name is required")
    .isLength({ max: 150 })
    .withMessage("Ticket name cannot exceed 150 characters"),

  body("description")
    .optional({ nullable: true })
    .isString()
    .withMessage("Description must be text"),

  body("ticket_status")
    .optional()
    .isIn(ticketStatusOptions)
    .withMessage("Invalid ticket status"),

  body("source")
    .notEmpty()
    .withMessage("Source is required")
    .isIn(sourceOptions)
    .withMessage("Invalid source"),

  body("priority")
    .notEmpty()
    .withMessage("Priority is required")
    .isIn(priorityOptions)
    .withMessage("Invalid priority"),

  body("ticket_owner_id")
    .notEmpty()
    .withMessage("Ticket owner is required")
    .isInt({ min: 1 })
    .withMessage("Invalid ticket owner"),

  body("associated_deal_id")
    .notEmpty()
    .withMessage("Associated deal is required")
    .isInt({ min: 1 })
    .withMessage("Invalid associated deal"),
];

const updateTicketValidator = [
  param("id").isInt({ min: 1 }).withMessage("Invalid ticket ID"),

  body("ticket_name")
    .optional()
    .trim()
    .notEmpty()
    .isLength({ max: 150 }),

  body("description")
    .optional({ nullable: true })
    .isString(),

  body("ticket_status")
    .optional()
    .isIn(ticketStatusOptions),

  body("source")
    .optional()
    .isIn(sourceOptions),

  body("priority")
    .optional()
    .isIn(priorityOptions),

  body("ticket_owner_id")
    .optional()
    .isInt({ min: 1 }),

  body("associated_deal_id")
    .optional()
    .isInt({ min: 1 }),
];

module.exports = {
  createTicketValidator,
  updateTicketValidator,
};