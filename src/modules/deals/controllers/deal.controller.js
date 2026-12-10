const {createDeal,getAllDeals, getDealById, updateDeal, deleteDeal,} = require("../services/deal.service");

const create = async (req, res, next) => {
  try {
    const deal = await createDeal(req.body);

    return res.status(201).json({
      success: true,
      message: "Deal created successfully",
      data: deal,
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      deal_stage = "",
      deal_owner_id = "",
      close_date = "",
    } = req.query;

    const result = await getAllDeals({
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      search,
      deal_stage,
      deal_owner_id,
      close_date,
    });

    return res.status(200).json({
      success: true,
      message: "Deals retrieved successfully",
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
    const dealId = req.params.id;

    const deal = await getDealById(dealId);

    return res.status(200).json({
      success: true,
      message: "Deal retrieved successfully",
      data: deal,
    });
  } catch (error) {
    next(error);
  }
};


const update = async (req, res, next) => {
  try {
    const dealId = req.params.id;

    const deal = await updateDeal(dealId, req.body);

    return res.status(200).json({
      success: true,
      message: "Deal updated successfully",
      data: deal,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const dealId = req.params.id;

    await deleteDeal(dealId);

    return res.status(200).json({
      success: true,
      message: "Deal deleted successfully",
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