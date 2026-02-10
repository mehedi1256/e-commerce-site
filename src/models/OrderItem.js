const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const OrderItem = sequelize.define('OrderItem', {
    order_item_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    order_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'orders',
            key: 'order_id'
        }
    },
    product_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'products',
            key: 'product_id'
        }
    },
    variant_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'product_variants',
            key: 'variant_id'
        }
    },
    product_name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    variant_name: {
        type: DataTypes.STRING(200)
    },
    sku: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    unit_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    total_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'order_items',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        { fields: ['order_id'] }
    ]
});

module.exports = OrderItem;
