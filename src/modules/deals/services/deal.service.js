const { Op } = require("sequelize");

const { Deal, Lead, User } = require("../models");

const { createRecord, getAllRecords, getRecordById, updateRecord, deleteRecord,} = require("../../../common/services/crud.service");

const buildSearchCondition = require("../../../common/utils/search");

const validateDealRelations = async (leadId, ownerId) => {
  const lead = await Lead.findByPk(leadId);

  if (!lead) {
    const error = new Error("Associated lead not found");
    error.statusCode = 404;
    throw error;
  }

  const owner = await User.findByPk(ownerId);

  if (!owner) {
    const error = new Error("Deal owner not found");
    error.statusCode = 404;
    throw error;
  }

  return { lead, owner };
};


const createDeal = async (dealData) => {
  await validateDealRelations(
    dealData.associated_lead_id,
    dealData.deal_owner_id
  );

  const deal = await createRecord(Deal, {
    ...dealData,
    closed_at: dealData.deal_stage === "won" ? new Date() : null,
  });

  return getRecordById(Deal, deal.id, {
    include: [
      {
        model: Lead,
        as: "associatedLead",
      },
      {
        model: User,
        as: "dealOwner",
        attributes: ["id", "first_name", "last_name", "email", "role"],
      },
    ],
  });
};


const getAllDeals = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    deal_stage = "",
    deal_owner_id = "",
    close_date = "",
  } = options;

  const where = {
    ...buildSearchCondition(search, ["deal_name"]),
  };

  if (deal_stage) {
    where.deal_stage = deal_stage;
  }

  if (deal_owner_id) {
    where.deal_owner_id = deal_owner_id;
  }

  if (close_date) {
    where.close_date = close_date;
  }

  return getAllRecords(Deal, {
    page,
    limit,
    where,
    include: [
      {
        model: Lead,
        as: "associatedLead",
        attributes: ["id", "first_name", "last_name", "email"],
      },
      {
        model: User,
        as: "dealOwner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    ],
    order: [["created_at", "DESC"]],
  });
};


const getDealById = async (dealId) => {
  return getRecordById(Deal, dealId, {
    include: [
      {
        model: Lead,
        as: "associatedLead",
      },
      {
        model: User,
        as: "dealOwner",
        attributes: ["id", "first_name", "last_name", "email", "role"],
      },
    ],
  });
};


const updateDeal = async (dealId, updateData) => {
  const existingDeal = await getRecordById(Deal, dealId);

  const allowedFields = [
    "deal_name",
    "deal_stage",
    "associated_lead_id",
    "amount",
    "deal_owner_id",
    "close_date",
    "priority",
  ];

  const filteredData = Object.fromEntries(
    Object.entries(updateData).filter(([key]) =>
      allowedFields.includes(key)
    )
  );

  const leadId =
    filteredData.associated_lead_id || existingDeal.associated_lead_id;

  const ownerId =
    filteredData.deal_owner_id || existingDeal.deal_owner_id;

  await validateDealRelations(leadId, ownerId);

  const nextStage = filteredData.deal_stage || existingDeal.deal_stage;

  // Record the actual closing time when a deal becomes Won
  if (nextStage === "won" && existingDeal.deal_stage !== "won") {
    filteredData.closed_at = new Date();
  }

  // Clear the closing time if a Won deal is reopened
  if (nextStage !== "won" && existingDeal.deal_stage === "won") {
    filteredData.closed_at = null;
  }

  await updateRecord(Deal, dealId, filteredData);

  return getDealById(dealId);
};


const deleteDeal = async (dealId) => {
  await deleteRecord(Deal, dealId);
  return true;
};


module.exports = {
  createDeal,
  getAllDeals,
  getDealById,
  updateDeal,
  deleteDeal,
};