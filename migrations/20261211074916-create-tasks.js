"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("tasks", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      due_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      time: {
        type: Sequelize.TIME,
        allowNull: true,
      },
      type: {
        type: Sequelize.ENUM("To-Do", "Call", "Email", "Meeting"),
        allowNull: false,
      },
      priority: {
        type: Sequelize.ENUM("Low", "Medium", "High", "Critical"),
        allowNull: false,
        defaultValue: "Medium",
      },
      assigned_to_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      note: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      completed: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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

    await queryInterface.addIndex("tasks", ["related_type", "related_id"]);
    await queryInterface.addIndex("tasks", ["assigned_to_id"]);
    await queryInterface.addIndex("tasks", ["created_by_id"]);
    await queryInterface.addIndex("tasks", ["due_date"]);
    await queryInterface.addIndex("tasks", ["completed"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("tasks");

    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS "enum_tasks_type";
      DROP TYPE IF EXISTS "enum_tasks_priority";
      DROP TYPE IF EXISTS "enum_tasks_related_type";
    `);
  },
};

