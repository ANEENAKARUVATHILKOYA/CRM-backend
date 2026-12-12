const { DataTypes } = require("sequelize");
const sequelize = require("../../../../config/database");

const Note = sequelize.define(
  "Note",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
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
    tableName: "notes",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Note;
