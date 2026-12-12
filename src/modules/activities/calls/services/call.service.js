const { Call } = require("../models");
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

const createCall = async (callData, userId) => {
  await validateRelatedRecord(
    callData.related_type,
    callData.related_id
  );

  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return await Call.create({
    contact: callData.contact,
    outcome: callData.outcome,
    date: callData.date,
    time: callData.time,
    description: callData.description || null,
    duration: callData.duration || null,
    related_type: callData.related_type,
    related_id: callData.related_id,
    created_by_id: userId,
  });
};

const getCallsByRelatedRecord = async (relatedType, relatedId) => {
  await validateRelatedRecord(relatedType, relatedId);

  return await Call.findAll({
    where: {
      related_type: relatedType,
      related_id: relatedId,
    },
    order: [["created_at", "DESC"]],
  });
};


const updateCall = async (callId, updateData, userId) => {
  const call = await Call.findByPk(callId);

  if (!call) {
    const error = new Error("Call not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the user who logged the call can update it
  if (Number(call.created_by_id) !== Number(userId)) {
    const error = new Error("You are not authorized to update this call");
    error.statusCode = 403;
    throw error;
  }

  const allowedFields = [
    "contact",
    "outcome",
    "date",
    "time",
    "description",
    "duration",
  ];

  const filteredData = {};

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field];
    }
  });

  await call.update(filteredData);

  return call;
};

const deleteCall = async (callId, userId) => {
  const call = await Call.findByPk(callId);

  if (!call) {
    const error = new Error("Call not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the user who logged the call can delete it
  if (Number(call.created_by_id) !== Number(userId)) {
    const error = new Error("You are not authorized to delete this call");
    error.statusCode = 403;
    throw error;
  }

  await call.destroy();

  return true;
};

module.exports = {
  createCall,
  getCallsByRelatedRecord,
  validateRelatedRecord,
  updateCall,
  deleteCall
};
