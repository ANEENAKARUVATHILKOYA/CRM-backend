const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const Ticket = sequelize.define(
  "Ticket",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    ticket_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    ticket_status: {
      type: DataTypes.ENUM(
        "new",
        "waiting_on_us",
        "waiting_on_contact",
        "closed"
      ),
      allowNull: false,
      defaultValue: "new",
    },

    source: {
      type: DataTypes.ENUM("chat", "email", "phone"),
      allowNull: false,
    },

    priority: {
      type: DataTypes.ENUM("low", "medium", "high", "critical"),
      allowNull: false,
    },

    ticket_owner_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    associated_deal_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "tickets",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Ticket;