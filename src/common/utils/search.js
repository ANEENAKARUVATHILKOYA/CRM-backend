const { Op } = require("sequelize");

const buildSearchCondition = (search, fields = []) => {
  if (!search || !fields.length) {
    return {};
  }

  return {
    [Op.or]: fields.map((field) => ({
      [field]: {
        [Op.iLike]: `%${search}%`,
      },
    })),
  };
};

module.exports = buildSearchCondition;