const { createCompany,  getAllCompanies, getCompanyById, updateCompany, deleteCompany} = require("../services/company.service");

const create = async (req, res, next) => {
  try {
    const company = await createCompany(req.body);

    return res.status(201).json({
      success: true,
      message: "Company created successfully",
      data: company,
    });
  } catch (error) {
    next(error);
  }
};


const getAll = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const search = req.query.search?.trim() || "";
    const industry = req.query.industry?.trim() || "";
    const city = req.query.city?.trim() || "";
    const country = req.query.country?.trim() || "";
    const status = req.query.status?.trim() || "";

    const result = await getAllCompanies(
      page,
      limit,
      search,
      industry,
      city,
      country,
      status
     );

    return res.status(200).json({
      success: true,
      message: "Companies retrieved successfully",
      pagination: {
        totalRecords: result.totalRecords,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
        limit: result.limit,
      },
      data: result.companies,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const companyId = req.params.id;

    const company = await getCompanyById(companyId);

    return res.status(200).json({
      success: true,
      message: "Company retrieved successfully",
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const companyId = req.params.id;

    const company = await updateCompany(companyId, req.body);

    return res.status(200).json({
      success: true,
      message: "Company updated successfully",
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const companyId = req.params.id;

    await deleteCompany(companyId);

    return res.status(200).json({
      success: true,
      message: "Company deleted successfully",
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
  remove
};