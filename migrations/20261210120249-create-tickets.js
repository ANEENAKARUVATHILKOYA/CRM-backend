"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("tickets", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      ticket_name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },

      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      ticket_status: {
        type: Sequelize.ENUM(
          "new",
          "waiting_on_us",
          "waiting_on_contact",
          "closed"
        ),
        allowNull: false,
        defaultValue: "new",
      },

      source: {
        type: Sequelize.ENUM("chat", "email", "phone"),
        allowNull: false,
      },

      priority: {
        type: Sequelize.ENUM("low", "medium", "high", "critical"),
        allowNull: false,
      },

      ticket_owner_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },

      associated_deal_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "deals",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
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

    await queryInterface.addIndex("tickets", ["ticket_owner_id"]);
    await queryInterface.addIndex("tickets", ["associated_deal_id"]);
    await queryInterface.addIndex("tickets", ["ticket_status"]);
    await queryInterface.addIndex("tickets", ["source"]);
    await queryInterface.addIndex("tickets", ["priority"]);
    await queryInterface.addIndex("tickets", ["ticket_name"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("tickets");

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_tickets_ticket_status";'
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_tickets_source";'
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_tickets_priority";'
    );
  },
};