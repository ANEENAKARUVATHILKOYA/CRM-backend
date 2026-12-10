"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("deals", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      deal_name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },

      deal_stage: {
        type: Sequelize.ENUM(
          "new",
          "qualified",
          "proposal",
          "negotiation",
          "won",
          "lost"
        ),
        allowNull: false,
        defaultValue: "new",
      },

      associated_lead_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "leads",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },

      amount: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
      },

      deal_owner_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },

      close_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      priority: {
        type: Sequelize.ENUM("high", "medium", "low"),
        allowNull: false,
        defaultValue: "medium",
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

    await queryInterface.addIndex("deals", ["associated_lead_id"]);
    await queryInterface.addIndex("deals", ["deal_owner_id"]);
    await queryInterface.addIndex("deals", ["deal_stage"]);
    await queryInterface.addIndex("deals", ["close_date"]);
    await queryInterface.addIndex("deals", ["priority"]);
    await queryInterface.addIndex("deals", ["deal_name"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("deals");

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_deals_deal_stage";'
    );

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_deals_priority";'
    );
  },
};