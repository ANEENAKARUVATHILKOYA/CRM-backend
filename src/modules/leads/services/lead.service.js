const { Op } = require("sequelize");

const { Lead, User } = require("../models");

const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require("../../../common/services/crud.service");

const buildSearchCondition = require("../../../common/utils/search");

const validateContactOwner = async (contactOwnerId) => {
  console.log("Contact Owner ID received:", contactOwnerId);
  const owner = await User.findByPk(contactOwnerId);
  console.log("Contact Owner found:", owner);

  if (!owner || !["admin", "sales"].includes(owner.role)) {
    const error = new Error("Invalid contact owner. Select an admin or sales user.");
    error.statusCode = 400;
    throw error;
  }

  return owner;
};

const createLead = async (leadData) => {
  await validateContactOwner(leadData.contact_owner_id);

  const lead = await createRecord(Lead, leadData);

  return getRecordById(Lead, lead.id, {
    include: [
      {
        model: User,
        as: "contactOwner",
        attributes: ["id", "first_name", "last_name", "email", "role"],
      },
    ],
  });
};

const getAllLeads = async (options = {}) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    lead_status = "",
    date = "",
  } = options;

  const where = {
    ...buildSearchCondition(search, [
      "first_name",
      "last_name",
      "email",
      "phone_number",
    ]),
  };

  if (lead_status) {
    where.lead_status = lead_status;
  }

  if (date) {
    const startDate = new Date(`${date}T00:00:00.000Z`);
    const endDate = new Date(`${date}T23:59:59.999Z`);

    where.created_at = {
      [Op.between]: [startDate, endDate],
    };
  }

  return getAllRecords(Lead, {
    page,
    limit,
    where,
    include: [
      {
        model: User,
        as: "contactOwner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    ],
    order: [["created_at", "DESC"]],
  });
};

const getLeadById = async (leadId) => {
  return getRecordById(Lead, leadId, {
    include: [
      {
        model: User,
        as: "contactOwner",
        attributes: ["id", "first_name", "last_name", "email", "role"],
      },
    ],
  });
};

const updateLead = async (leadId, updateData) => {
  if (updateData.contact_owner_id) {
    await validateContactOwner(updateData.contact_owner_id);
  }

  await updateRecord(Lead, leadId, updateData);

  return getLeadById(leadId);
};

const deleteLead = async (leadId) => {
  await deleteRecord(Lead, leadId);

  return true;
};


module.exports = {
    createLead,
    getAllLeads,
    getLeadById,
    updateLead,
    deleteLead
}