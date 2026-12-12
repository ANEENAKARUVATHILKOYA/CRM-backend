const { Note } = require("../models");
const { User } = require("../../../users/models");
const { Company } = require("../../../companies/models");
const { Lead } = require("../../../leads/models");
const { Deal } = require("../../../deals/models");
const { Ticket } = require("../../../tickets/models");

const relatedModels = {
  company: Company,
  lead: Lead,
  deal: Deal,
  ticket: Ticket,
};

// Check whether the related record exists
const validateRelatedRecord = async (relatedType, relatedId) => {
  const Model = relatedModels[relatedType];

  if (!Model) {
    const error = new Error("Invalid related record type");
    error.statusCode = 400;
    throw error;
  }

  const record = await Model.findByPk(relatedId);

  if (!record) {
    const error = new Error(`${relatedType} not found`);
    error.statusCode = 404;
    throw error;
  }
};

// Create a note
const createNote = async (noteData, userId) => {
  await validateRelatedRecord(
    noteData.related_type,
    noteData.related_id
  );

  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return await Note.create({
    text: noteData.text,
    related_type: noteData.related_type,
    related_id: noteData.related_id,
    created_by_id: userId,
  });
};



const getNotesByRelatedRecord = async (relatedType, relatedId) => {
  await validateRelatedRecord(relatedType, relatedId);

  const notes = await Note.findAll({
    where: {
      related_type: relatedType,
      related_id: relatedId,
    },
    order: [["created_at", "DESC"]],
  });

  return notes;
};


const updateNote = async (noteId, updateData, userId) => {
  const note = await Note.findByPk(noteId);

  if (!note) {
    const error = new Error("Note not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the note creator can update it
  if (note.created_by_id !== userId) {
    const error = new Error("You are not authorized to update this note");
    error.statusCode = 403;
    throw error;
  }

  await note.update({
    text: updateData.text,
  });

  return note;
};



const deleteNote = async (noteId, userId) => {
  const note = await Note.findByPk(noteId);

  if (!note) {
    const error = new Error("Note not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the note creator can delete it
  if (note.created_by_id !== userId) {
    const error = new Error("You are not authorized to delete this note");
    error.statusCode = 403;
    throw error;
  }

  await note.destroy();

  return true;
};


module.exports = {
  validateRelatedRecord,
  createNote,
  getNotesByRelatedRecord,
  updateNote,
  deleteNote

};
