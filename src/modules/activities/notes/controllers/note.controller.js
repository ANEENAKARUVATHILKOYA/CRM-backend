const noteService = require("../services/note.service");

// Create a note
const createNote = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const note = await noteService.createNote(
      {
        text: req.body.text,
        related_type: relatedType,
        related_id: Number(relatedId),
      },
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: note,
    });
  } catch (error) {
    next(error);
  }
};


const getNotes = async (req, res, next) => {
  try {
    const { relatedType, relatedId } = req.params;

    const notes = await noteService.getNotesByRelatedRecord(
      relatedType,
      Number(relatedId)
    );

    return res.status(200).json({
      success: true,
      message: "Notes retrieved successfully",
      totalRecords: notes.length,
      data: notes,
    });
  } catch (error) {
    next(error);
  }
};


const updateNote = async (req, res, next) => {
  try {
    const note = await noteService.updateNote(
      Number(req.params.noteId),
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      data: note,
    });
  } catch (error) {
    next(error);
  }
};


const deleteNote = async (req, res, next) => {
  try {
    await noteService.deleteNote(
      Number(req.params.noteId),
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};



module.exports = {
  createNote,
  getNotes,
  updateNote,
  deleteNote
};
