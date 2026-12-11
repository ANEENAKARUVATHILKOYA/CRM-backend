const ticketService = require("../services/ticket.service");

// Create ticket
const createTicket = async (req, res, next) => {
  try {
    const ticket = await ticketService.createTicket(req.body);

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Get all tickets
const getAllTickets = async (req, res, next) => {
  try {
    const result = await ticketService.getAllTickets(req.query);

    return res.status(200).json({
      success: true,
      message: "Tickets retrieved successfully",
      pagination: {
        totalRecords: result.totalRecords,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
        limit: result.limit,
      },
      data: result.records,
    });
  } catch (error) {
    next(error);
  }
};

// Get ticket by ID
const getTicketById = async (req, res, next) => {
  try {
    const ticket = await ticketService.getTicketById(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Ticket retrieved successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Update ticket
const updateTicket = async (req, res, next) => {
  try {
    const ticket = await ticketService.updateTicket(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Delete ticket
const deleteTicket = async (req, res, next) => {
  try {
    await ticketService.deleteTicket(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};