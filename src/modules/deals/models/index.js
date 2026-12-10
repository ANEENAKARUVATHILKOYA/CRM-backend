const Deal = require("./deal.model");
const Lead = require("../../leads/models/lead.model");
const User = require("../../users/models/user.model");

// A deal belongs to one lead
Deal.belongsTo(Lead, {
  foreignKey: "associated_lead_id",
  as: "associatedLead",
});

Lead.hasMany(Deal, {
  foreignKey: "associated_lead_id",
  as: "deals",
});

// A deal belongs to one user (owner)
Deal.belongsTo(User, {
  foreignKey: "deal_owner_id",
  as: "dealOwner",
});

User.hasMany(Deal, {
  foreignKey: "deal_owner_id",
  as: "ownedDeals",
});

module.exports = { Deal, Lead, User };