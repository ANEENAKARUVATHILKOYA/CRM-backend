"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("notes", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      text: {
        type: Sequelize.TEXT,
        allowNull: false,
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

    await queryInterface.addIndex("notes", ["related_type", "related_id"]);
    await queryInterface.addIndex("notes", ["created_by_id"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("notes");
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_notes_related_type";'
    );
  },
};
