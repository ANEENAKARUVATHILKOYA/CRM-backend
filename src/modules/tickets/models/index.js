const Ticket = require("./ticket.model");
const User = require("../../users/models/user.model");
const Deal = require("../../deals/models/deal.model");

// One user can own many tickets
Ticket.belongsTo(User, {
  foreignKey: "ticket_owner_id",
  as: "ticketOwner",
});

User.hasMany(Ticket, {
  foreignKey: "ticket_owner_id",
  as: "ownedTickets",
});

// One deal can have many tickets
Ticket.belongsTo(Deal, {
  foreignKey: "associated_deal_id",
  as: "associatedDeal",
});

Deal.hasMany(Ticket, {
  foreignKey: "associated_deal_id",
  as: "tickets",
});

module.exports = {
  Ticket,
  User,
  Deal,
};