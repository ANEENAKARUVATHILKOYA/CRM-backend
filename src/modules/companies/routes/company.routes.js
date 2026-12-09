const express = require("express");

const router = express.Router();

const { create, getAll, getById, update,remove } = require("../controllers/company.controller");
const { createCompanyValidator,  updateCompanyValidator, } = require("../validators/company.validator");

const validate = require("../../../middlewares/validate.middleware");
const authenticateUser = require("../../../middlewares/auth.middleware");

// Create company
router.post("/", authenticateUser, createCompanyValidator, validate, create);

// Get all companies
router.get("/", authenticateUser, getAll);

// Get company by ID
router.get("/:id",authenticateUser,getById);

//update company
router.put("/:id", authenticateUser, updateCompanyValidator, validate, update);


//delete company
router.delete("/:id", authenticateUser, remove);

module.exports = router;