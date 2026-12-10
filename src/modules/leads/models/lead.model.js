const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    phone_number: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    job_title: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    contact_owner_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    lead_status: {
      type: DataTypes.ENUM("new", "contacted", "qualified", "lost"),
      allowNull: false,
      defaultValue: "new",
    },
    products: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    company: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    tableName: "leads",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Lead;