
const express = require("express");
const router = express.Router();

const {
  authenticateUser,
  authorizeRoles,
} = require("../../../../middlewares/auth.middleware");

const meetingController = require("../controllers/meeting.controller");

const {
  validateMeeting,
  validateUpdateMeeting,
} = require("../validators/meeting.validator");

// Create a meeting
router.post(
  "/:relatedType/:relatedId/meetings",
  authenticateUser,
  validateMeeting,
  meetingController.createMeeting
);

// Get meetings for a Company, Lead, Deal or Ticket
router.get(
  "/:relatedType/:relatedId/meetings",
 authenticateUser,
  meetingController.getMeetings
);

// Update a meeting
router.put(
  "/meetings/:meetingId",
 authenticateUser,
  validateUpdateMeeting,
  meetingController.updateMeeting
);

// Delete a meeting
router.delete(
  "/meetings/:meetingId",
  authenticateUser,
  meetingController.deleteMeeting
);

module.exports = router;
