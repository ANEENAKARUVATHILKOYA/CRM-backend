const Lead = require("./lead.model");
const User = require("../../users/models/user.model");

// A lead belongs to one contact owner
Lead.belongsTo(User, {
  foreignKey: "contact_owner_id",
  as: "contactOwner",
});

// A user can own multiple leads
User.hasMany(Lead, {
  foreignKey: "contact_owner_id",
  as: "ownedLeads",
});

module.exports = {
  Lead,
  User,
};