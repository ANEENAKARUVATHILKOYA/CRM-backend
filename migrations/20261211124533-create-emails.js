"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("emails", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      recipient: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      cc: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      bcc: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      subject: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      body: {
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

    await queryInterface.addIndex("emails", ["related_type", "related_id"]);
    await queryInterface.addIndex("emails", ["created_by_id"]);
    await queryInterface.addIndex("emails", ["recipient"]);
    await queryInterface.addIndex("emails", ["created_at"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("emails");

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_emails_related_type";'
    );
  },
};
