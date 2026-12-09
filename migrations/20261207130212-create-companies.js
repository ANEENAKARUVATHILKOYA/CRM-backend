"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("companies", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      company_name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },

      domain_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      company_owner_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },

      industry: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      country_region: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      number_of_employees: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },

      annual_revenue: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: true,
      },

      phone_number: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      email: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      status: {
        type: Sequelize.STRING(30),
        allowNull: false,
        defaultValue: "active",
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("companies", ["company_owner_id"]);
    await queryInterface.addIndex("companies", ["company_name"]);
    await queryInterface.addIndex("companies", ["industry"]);
    await queryInterface.addIndex("companies", ["city"]);
    await queryInterface.addIndex("companies", ["country_region"]);
    await queryInterface.addIndex("companies", ["status"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("companies");
  },
};
