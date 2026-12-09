
const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const Company = sequelize.define(
  "Company",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    company_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    domain_name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    company_owner_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    industry: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    type: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    city: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    country_region: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    number_of_employees: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0,
      },
    },

    annual_revenue: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      validate: {
        min: 0,
      },
    },

    phone_number: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },

    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },

    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "companies",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Company;
