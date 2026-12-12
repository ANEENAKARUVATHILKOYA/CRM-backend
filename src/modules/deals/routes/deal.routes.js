const express = require("express");
const router = express.Router();

const { create, getAll, getById, update, remove,} = require("../controllers/deal.controller");

const { createDealValidator, updateDealValidator } = require("../validators/deal.validator");

const validate = require("../../../middlewares/validate.middleware");
const {
  authenticateUser,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");

// Create deal
router.post("/", authenticateUser, createDealValidator, validate, create);

// Get all deals
router.get("/",authenticateUser, getAll);

// Get deal by ID
router.get("/:id",authenticateUser, getById);

// Update deal
router.put("/:id", authenticateUser, updateDealValidator, validate, update);

// Delete deal
router.delete("/:id", authenticateUser, remove);

module.exports = router;