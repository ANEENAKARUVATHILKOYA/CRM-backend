const express = require("express");
const router = express.Router();

const { create, getAll, getById, update, remove,} = require("../controllers/deal.controller");

const { createDealValidator, updateDealValidator } = require("../validators/deal.validator");

const validate = require("../../../middlewares/validate.middleware");
const authenticate = require("../../../middlewares/auth.middleware");

// Create deal
router.post("/", authenticate, createDealValidator, validate, create);

// Get all deals
router.get("/", authenticate, getAll);

// Get deal by ID
router.get("/:id", authenticate, getById);

// Update deal
router.put("/:id", authenticate, updateDealValidator, validate, update);

// Delete deal
router.delete("/:id", authenticate, remove);

module.exports = router;