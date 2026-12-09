const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    phone_number: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    company_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    industry_type: {
      type: DataTypes.ENUM(
        "technology",
        "finance",
        "healthcare",
        "retail",
        "education"
      ),
      allowNull: false,
    },

    country_region: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM(
        "admin",
        "manager",
        "sales",
        "marketing",
        "support"
      ),
      allowNull: false,
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "users",
    timestamps: true,
    underscored: true,
  }
);

module.exports = User;
