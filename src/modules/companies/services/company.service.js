
const { Company, User } = require("../models");
const { Op } = require("sequelize");

const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require("../../../common/services/crud.service");

const buildSearchCondition = require("../../../common/utils/search");

// Common include for company owner
const companyInclude = [
  {
    model: User,
    as: "owner",
    attributes: ["id", "first_name", "last_name", "email"],
  },
];

// Validate company owner
const validateCompanyOwner = async (ownerId) => {
  const owner = await User.findByPk(ownerId);

  if (!owner) {
    const error = new Error("Selected company owner does not exist");
    error.statusCode = 404;
    throw error;
  }
};

// Create company
const createCompany = async (companyData) => {
  await validateCompanyOwner(companyData.company_owner_id);

  const company = await createRecord(Company, companyData);

  return await getCompanyById(company.id);
};

// Get all companies
const getAllCompanies = async (
  page = 1,
  limit = 10,
  search = "",
  industry = "",
  city = "",
  country = "",
  status = ""
) => {
  const whereCondition = {
    ...buildSearchCondition(search, [
      "company_name",
      "domain_name",
      "email",
      "phone_number",
    ]),
  };

  if (industry) {
    whereCondition.industry = { [Op.iLike]: industry };
  }

  if (city) {
    whereCondition.city = { [Op.iLike]: city };
  }

  if (country) {
    whereCondition.country_region = { [Op.iLike]: country };
  }

  if (status) {
    whereCondition.status = { [Op.iLike]: status };
  }

  const result = await getAllRecords(Company, {
    page,
    limit,
    where: whereCondition,
    include: companyInclude,
    order: [["created_at", "DESC"]],
  });

  return {
    companies: result.records,
    totalRecords: result.totalRecords,
    totalPages: result.totalPages,
    currentPage: result.currentPage,
    limit: result.limit,
  };
};

// Get company by ID
const getCompanyById = async (companyId) => {
  return await getRecordById(Company, companyId, {
    include: companyInclude,
    rejectOnEmpty: false,
  }).then((company) => {
    if (!company) {
      const error = new Error("Company not found");
      error.statusCode = 404;
      throw error;
    }
    return company;
  });
};

// Update company
const updateCompany = async (companyId, updateData) => {
  const allowedFields = [
    "company_name",
    "domain_name",
    "company_owner_id",
    "industry",
    "type",
    "city",
    "country_region",
    "number_of_employees",
    "annual_revenue",
    "phone_number",
    "email",
    "status",
  ];

  const filteredData = {};

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field];
    }
  });

  if (filteredData.company_owner_id) {
    await validateCompanyOwner(filteredData.company_owner_id);
  }

  await updateRecord(Company, companyId, filteredData);

  return await getCompanyById(companyId);
};

// Delete company
const deleteCompany = async (companyId) => {
  return await deleteRecord(Company, companyId);
};

module.exports = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
