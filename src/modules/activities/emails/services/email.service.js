const { Email } = require("../models");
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

const createEmail = async (emailData, userId) => {
  await validateRelatedRecord(
    emailData.related_type,
    emailData.related_id
  );

  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return await Email.create({
    recipient: emailData.recipient,
    cc: emailData.cc || null,
    bcc: emailData.bcc || null,
    subject: emailData.subject,
    body: emailData.body,
    related_type: emailData.related_type,
    related_id: emailData.related_id,
    created_by_id: userId,
  });
};

const getEmailsByRelatedRecord = async (relatedType, relatedId) => {
  await validateRelatedRecord(relatedType, relatedId);

  return await Email.findAll({
    where: {
      related_type: relatedType,
      related_id: relatedId,
    },
    order: [["created_at", "DESC"]],
  });
};


const updateEmail = async (emailId, updateData, userId) => {
  const email = await Email.findByPk(emailId);

  if (!email) {
    const error = new Error("Email record not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the user who created the email record can update it
  if (Number(email.created_by_id) !== Number(userId)) {
    const error = new Error(
      "You are not authorized to update this email record"
    );
    error.statusCode = 403;
    throw error;
  }

  const allowedFields = [
    "recipient",
    "cc",
    "bcc",
    "subject",
    "body",
  ];

  const filteredData = {};

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field] || null;
    }
  });

  await email.update(filteredData);

  return email;
};

const deleteEmail = async (emailId, userId) => {
  const email = await Email.findByPk(emailId);

  if (!email) {
    const error = new Error("Email record not found");
    error.statusCode = 404;
    throw error;
  }

  // Only the user who created the email record can delete it
  if (Number(email.created_by_id) !== Number(userId)) {
    const error = new Error(
      "You are not authorized to delete this email record"
    );
    error.statusCode = 403;
    throw error;
  }

  await email.destroy();

  return true;
};

module.exports = {
  createEmail,
  getEmailsByRelatedRecord,
  validateRelatedRecord,
  updateEmail,
  deleteEmail,
};
