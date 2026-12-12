const express = require("express");
const router = express.Router();

const { create, getAll, getById, update, remove} = require("../controllers/lead.controller");

const { createLeadValidator, updateLeadValidator,} = require("../validators/lead.validator");

const validate = require("../../../middlewares/validate.middleware");
const {
  authenticateUser,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");

// Create a lead
router.post("/",authenticateUser, createLeadValidator, validate, create);

// Get all leads
router.get("/", authenticateUser, getAll);

// Get lead by ID
router.get("/:id",authenticateUser, getById);

// Update a lead
router.put("/:id",authenticateUser, updateLeadValidator, validate, update);

// Delete a lead
router.delete("/:id", authenticateUser, remove);

module.exports = router;