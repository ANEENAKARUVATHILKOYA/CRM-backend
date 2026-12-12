const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const Deal = sequelize.define(
    "Deal",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        deal_name: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        deal_stage: {
            type: DataTypes.ENUM(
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
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        amount: {
            type: DataTypes.DECIMAL(15, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        deal_owner_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        close_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        closed_at: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        priority: {
            type: DataTypes.ENUM("high", "medium", "low"),
            allowNull: false,
            defaultValue: "medium",
        },
    },
    {
        tableName: "deals",
        timestamps: true,
        underscored: true,
    }
);

module.exports = Deal;