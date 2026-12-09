const getPagination = require("../utils/pagination");

const createRecord = async (Model, data) => {
  return await Model.create(data);
};

const getAllRecords = async (Model, options = {}) => {
  const {
    page = 1,
    limit = 10,
    where = {},
    include = [],
    order,
    attributes,
  } = options;

  const pagination = getPagination(page, limit);

  const result = await Model.findAndCountAll({
    where,
    include,
    order,
    attributes,
    limit: pagination.limit,
    offset: pagination.offset,
    distinct: true,
  });

  return {
    records: result.rows,
    totalRecords: result.count,
    totalPages: Math.ceil(result.count / pagination.limit),
    currentPage: pagination.currentPage,
    limit: pagination.limit,
  };
};

const getRecordById = async (Model, id, options = {}) => {
  const record = await Model.findByPk(id, options);

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

const updateRecord = async (Model, id, data) => {
  const record = await getRecordById(Model, id);

  await record.update(data);

  return record;
};

const deleteRecord = async (Model, id) => {
  const record = await getRecordById(Model, id);

  await record.destroy();

  return true;
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};