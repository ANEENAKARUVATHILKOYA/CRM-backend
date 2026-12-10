const express = require("express");
const router = express.Router();

const { create, getAll, getById, update, remove} = require("../controllers/lead.controller");

const { createLeadValidator, updateLeadValidator,} = require("../validators/lead.validator");

const validate = require("../../../middlewares/validate.middleware");
const authenticate = require("../../../middlewares/auth.middleware");

// Create a lead
router.post("/", authenticate, createLeadValidator, validate, create);

// Get all leads
router.get("/", authenticate, getAll);

// Get lead by ID
router.get("/:id", authenticate, getById);

// Update a lead
router.put("/:id", authenticate, updateLeadValidator, validate, update);

// Delete a lead
router.delete("/:id", authenticate, remove);

module.exports = router;