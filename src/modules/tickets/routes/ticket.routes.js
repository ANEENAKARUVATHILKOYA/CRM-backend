const express = require("express");
const router = express.Router();

const { createTicket, getAllTickets, getTicketById, updateTicket, deleteTicket,} = require("../controllers/ticket.controller");

const {createTicketValidator, updateTicketValidator} = require("../validators/ticket.validator");

const validate = require("../../../middlewares/validate.middleware");
const authenticate = require("../../../middlewares/auth.middleware");

// Create ticket
router.post("/", authenticate, createTicketValidator, validate, createTicket);

// Get all tickets
router.get("/", authenticate, getAllTickets);

// Get ticket by ID
router.get("/:id", authenticate, getTicketById);

// Update ticket
router.put("/:id", authenticate, updateTicketValidator, validate, updateTicket);

// Delete ticket
router.delete("/:id", authenticate, deleteTicket);

module.exports = router;