"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("leads", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,                
        autoIncrement: true,
        allowNull: false,
      },

      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },

      first_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      last_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      phone_number: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      job_title: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      contact_owner_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },

      lead_status: {
        type: Sequelize.ENUM(
          "new",
          "contacted",
          "qualified",
          "lost"
        ),
        allowNull: false,
        defaultValue: "new",
      },

      products: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      company: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("leads", ["contact_owner_id"]);
    await queryInterface.addIndex("leads", ["email"]);
    await queryInterface.addIndex("leads", ["lead_status"]);
    await queryInterface.addIndex("leads", ["company"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("leads");
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_leads_lead_status";'
    );
  },
};