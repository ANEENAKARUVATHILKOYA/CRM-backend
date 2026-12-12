
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("calls", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      contact: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      outcome: {
        type: Sequelize.ENUM(
          "Connected",
          "Busy",
          "No Answer",
          "Wrong Number"
        ),
        allowNull: false,
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      time: {
        type: Sequelize.TIME,
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      duration: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      related_type: {
        type: Sequelize.ENUM("company", "lead", "deal", "ticket"),
        allowNull: false,
      },
      related_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      created_by_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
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

    await queryInterface.addIndex("calls", ["related_type", "related_id"]);
    await queryInterface.addIndex("calls", ["created_by_id"]);
    await queryInterface.addIndex("calls", ["date"]);
    await queryInterface.addIndex("calls", ["outcome"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("calls");
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_calls_outcome";'
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_calls_related_type";'
    );
  },
};
