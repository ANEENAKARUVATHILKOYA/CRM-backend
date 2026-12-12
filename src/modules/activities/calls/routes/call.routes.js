const express = require("express");
const router = express.Router();

const {
  authenticateUser,
  authorizeRoles,
} = require("../../../../middlewares/auth.middleware");
const callController = require("../controllers/call.controller");

const {
  validateCall,
  validateUpdateCall,
} = require("../validators/call.validator");

// Create a call
router.post(
  "/:relatedType/:relatedId/calls",
  authenticateUser,
  validateCall,
  callController.createCall
);

// Get calls for a Company, Lead, Deal or Ticket
router.get(
  "/:relatedType/:relatedId/calls",
  authenticateUser,
  callController.getCalls
);

// Update a call
router.put(
  "/calls/:callId",
 authenticateUser,
  validateUpdateCall,
  callController.updateCall
);

// Delete a call
router.delete(
  "/calls/:callId",
 authenticateUser,
  callController.deleteCall
);

module.exports = router;
