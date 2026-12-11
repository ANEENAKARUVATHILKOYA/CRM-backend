const { Op } = require("sequelize");

const { Ticket, User, Deal } = require("../models");

const { createRecord, getAllRecords, getRecordById, updateRecord, deleteRecord,} = require("../../../common/services/crud.service");

const buildSearchCondition = require("../../../common/utils/search");

// Validate ticket owner and associated deal
const validateTicketRelations = async (ownerId, dealId) => {
  const owner = await User.findByPk(ownerId);

  if (!owner) {
    const error = new Error("Ticket owner not found");
    error.statusCode = 404;
    throw error;
  }

  const deal = await Deal.findByPk(dealId);

  if (!deal) {
    const error = new Error("Associated deal not found");
    error.statusCode = 404;
    throw error;
  }
};

// Create ticket
const createTicket = async (data) => {
  await validateTicketRelations(
    data.ticket_owner_id,
    data.associated_deal_id
  );

  const ticket = await createRecord(Ticket, data);

  return await getTicketById(ticket.id);
};

// Get all tickets
const getAllTickets = async (query) => {
  const {
    page = 1,
    limit = 10,
    search,
    ticket_status,
    source,
    priority,
    ticket_owner_id,
    associated_deal_id,
    start_date,
    end_date,
  } = query;

  const where = {
    ...buildSearchCondition(search, ["ticket_name"]),
  };

  if (ticket_status) where.ticket_status = ticket_status;
  if (source) where.source = source;
  if (priority) where.priority = priority;
  if (ticket_owner_id) where.ticket_owner_id = ticket_owner_id;
  if (associated_deal_id) where.associated_deal_id = associated_deal_id;

  if (start_date || end_date) {
    where.created_at = {};

    if (start_date) {
      where.created_at[Op.gte] = new Date(`${start_date}T00:00:00.000Z`);
    }

    if (end_date) {
      where.created_at[Op.lte] = new Date(`${end_date}T23:59:59.999Z`);
    }
  }

  return await getAllRecords(Ticket, {
    page,
    limit,
    where,
    include: [
      {
        model: User,
        as: "ticketOwner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
      {
        model: Deal,
        as: "associatedDeal",
        attributes: ["id", "deal_name"],
      },
    ],
    order: [["created_at", "DESC"]],
  });
};

// Get ticket by ID
const getTicketById = async (id) => {
  return await getRecordById(Ticket, id, {
    include: [
      {
        model: User,
        as: "ticketOwner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
      {
        model: Deal,
        as: "associatedDeal",
        attributes: ["id", "deal_name"],
      },
    ],
  });
};

// Update ticket
const updateTicket = async (id, data) => {
  const existingTicket = await getRecordById(Ticket, id);

  const allowedFields = [
    "ticket_name",
    "description",
    "ticket_status",
    "source",
    "priority",
    "ticket_owner_id",
    "associated_deal_id",
  ];

  const updateData = {};

  allowedFields.forEach((field) => {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  });

  await validateTicketRelations(
    updateData.ticket_owner_id ?? existingTicket.ticket_owner_id,
    updateData.associated_deal_id ?? existingTicket.associated_deal_id
  );

  await updateRecord(Ticket, id, updateData);

  return await getTicketById(id);
};

// Delete ticket
const deleteTicket = async (id) => {
  return await deleteRecord(Ticket, id);
};

module.exports = {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};