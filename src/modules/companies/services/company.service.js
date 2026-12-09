const { Company, User } = require("../models");
const { Op } = require("sequelize");

const createCompany = async (companyData) => {
  // Check whether the selected company owner exists
  const owner = await User.findByPk(companyData.company_owner_id);

  if (!owner) {
    const error = new Error("Selected company owner does not exist");
    error.statusCode = 404;
    throw error;
  }

  // Create company
  const company = await Company.create(companyData);

  // Return company with owner details
  return Company.findByPk(company.id, {
    include: [
      {
        model: User,
        as: "owner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    ],
  });
};

const getAllCompanies = async (page = 1, limit = 10, search = "",  industry = "", city = "", country = "", status = "") => {
  const offset = (page - 1) * limit;

 const whereCondition = {};

if (search) {
  whereCondition[Op.or] = [
    { company_name: { [Op.iLike]: `%${search}%` } },
    { domain_name: { [Op.iLike]: `%${search}%` } },
    { email: { [Op.iLike]: `%${search}%` } },
    { phone_number: { [Op.iLike]: `%${search}%` } },
  ];
}

if (industry) {
  whereCondition.industry = {
    [Op.iLike]: industry,
  };
}

if (city) {
  whereCondition.city = {
    [Op.iLike]: city,
  };
}
if (country) {
  whereCondition.country_region = {
    [Op.iLike]: country,
  };
}

if(status){
  whereCondition.status ={
    [Op.iLike]:status,
  }
}

  const { count, rows } = await Company.findAndCountAll({
    where: whereCondition,
    include: [
      {
        model: User,
        as: "owner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    ],
    order: [["created_at", "DESC"]],
    limit,
    offset,
    distinct: true,
  });

  return {
    companies: rows,
    totalRecords: count,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
    limit,
  };
};


const getCompanyById = async (companyId) => {
  const company = await Company.findByPk(companyId, {
    include: [
      {
        model: User,
        as: "owner",
        attributes: ["id", "first_name", "last_name", "email"],
      },
    ],
  });

  if (!company) {
    const error = new Error("Company not found");
    error.statusCode = 404;
    throw error;
  }

  return company;
};


const updateCompany = async (companyId, updateData) => {
  const company = await Company.findByPk(companyId);

  if (!company) {
    const error = new Error("Company not found");
    error.statusCode = 404;
    throw error;
  }

  if (updateData.company_owner_id) {
    const owner = await User.findByPk(updateData.company_owner_id);

    if (!owner) {
      const error = new Error("Selected company owner does not exist");
      error.statusCode = 404;
      throw error;
    }
  }

  await company.update(updateData);

  return getCompanyById(companyId);
};


const deleteCompany = async (companyId) => {
  const company = await Company.findByPk(companyId);

  if (!company) {
    const error = new Error("Company not found");
    error.statusCode = 404;
    throw error;
  }

  await company.destroy();

  return true;
};

module.exports = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany
};