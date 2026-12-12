const express = require("express");
const router = express.Router();

const {
  authenticateUser,
  authorizeRoles,
} = require("../../../../middlewares/auth.middleware");
const noteController = require("../controllers/note.controller");
const validateNote = require("../validators/note.validator");

// Create a note for a company, lead, deal, or ticket
router.post(
  "/:relatedType/:relatedId/notes",
  authenticateUser,
  validateNote,
  noteController.createNote
);

router.get(
  "/:relatedType/:relatedId/notes",
  authenticateUser,
  noteController.getNotes
);

router.put(
  "/notes/:noteId",
  authenticateUser,
  validateNote,
  noteController.updateNote
);


router.delete(
  "/notes/:noteId",
   authenticateUser,
  noteController.deleteNote
);

module.exports = router;

