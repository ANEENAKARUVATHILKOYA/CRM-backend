
const express = require("express");
const router = express.Router();

const {
  authenticateUser,
  authorizeRoles,
} = require("../../../../middlewares/auth.middleware");

const emailController = require("../controllers/email.controller");

const {
  validateEmail,
  validateUpdateEmail,
} = require("../validators/email.validator");

// Create an email activity
router.post(
  "/:relatedType/:relatedId/emails",
 authenticateUser,
  validateEmail,
  emailController.createEmail
);

// Get email activities for a record
router.get(
  "/:relatedType/:relatedId/emails",
 authenticateUser,
  emailController.getEmails
);

// Update an email activity
router.put(
  "/emails/:emailId",
  authenticateUser,
  validateUpdateEmail,
  emailController.updateEmail
);

// Delete an email activity
router.delete(
  "/emails/:emailId",
 authenticateUser,
  emailController.deleteEmail
);

module.exports = router;
