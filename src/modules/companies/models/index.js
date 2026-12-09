const Company = require("./company.model");
const User = require("../../users/models/user.model");

// A company belongs to one user (company owner)
Company.belongsTo(User, {
  foreignKey: "company_owner_id",
  as: "owner",
});

// A user can own multiple companies
User.hasMany(Company, {
  foreignKey: "company_owner_id",
  as: "ownedCompanies",
});

module.exports = { Company, User };