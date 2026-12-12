const express = require("express");
const router = express.Router();

const { createTicket, getAllTickets, getTicketById, updateTicket, deleteTicket,} = require("../controllers/ticket.controller");

const {createTicketValidator, updateTicketValidator} = require("../validators/ticket.validator");

const validate = require("../../../middlewares/validate.middleware");
const {
  authenticateUser,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");

// Create ticket
router.post("/", authenticateUser, createTicketValidator, validate, createTicket);

// Get all tickets
router.get("/",authenticateUser, getAllTickets);

// Get ticket by ID
router.get("/:id", authenticateUser, getTicketById);

// Update ticket
router.put("/:id", authenticateUser, updateTicketValidator, validate, updateTicket);

// Delete ticket
router.delete("/:id", authenticateUser, deleteTicket);

module.exports = router;