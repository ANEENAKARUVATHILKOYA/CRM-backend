const { createLead, getAllLeads, getLeadById, updateLead, deleteLead,} = require("../services/lead.service");

const create = async (req, res, next) => {
  try {
    const lead = await createLead(req.body);

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};


const getAll = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));

    const search = req.query.search?.trim() || "";
    const lead_status = req.query.lead_status?.trim() || "";
    const date = req.query.date?.trim() || "";

    const result = await getAllLeads({
      page,
      limit,
      search,
      lead_status,
      date,
    });

    return res.status(200).json({
      success: true,
      message: "Leads retrieved successfully",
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

const getById = async (req, res, next) => {
  try {
    const leadId = req.params.id;

    const lead = await getLeadById(leadId);

    return res.status(200).json({
      success: true,
      message: "Lead retrieved successfully",
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const leadId = req.params.id;

    const lead = await updateLead(leadId, req.body);

    return res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const leadId = req.params.id;

    await deleteLead(leadId);

    return res.status(200).json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  update,
  remove,
};