const { DataTypes } = require("sequelize");
const sequelize = require("../../../../config/database");

const Call = sequelize.define(
  "Call",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    contact: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    outcome: {
      type: DataTypes.ENUM(
        "Connected",
        "Busy",
        "No Answer",
        "Wrong Number"
      ),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    duration: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    related_type: {
      type: DataTypes.ENUM("company", "lead", "deal", "ticket"),
      allowNull: false,
    },
    related_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    created_by_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "calls",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Call;
