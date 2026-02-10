const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ShippingMethod = sequelize.define('ShippingMethod', {
    shipping_method_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    description: {
        type: DataTypes.STRING(255)
    },
    base_cost: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    cost_per_kg: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    estimated_days_min: {
        type: DataTypes.INTEGER
    },
    estimated_days_max: {
        type: DataTypes.INTEGER
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'shipping_methods',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = ShippingMethod;
