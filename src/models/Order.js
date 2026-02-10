const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Order = sequelize.define('Order', {
    order_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'users',
            key: 'user_id'
        }
    },
    order_number: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    order_status: {
        type: DataTypes.ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'),
        defaultValue: 'pending'
    },
    payment_status: {
        type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'),
        defaultValue: 'pending'
    },
    payment_method: {
        type: DataTypes.STRING(50)
    },
    subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    tax_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    shipping_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    discount_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    currency: {
        type: DataTypes.STRING(3),
        defaultValue: 'USD'
    },
    customer_notes: {
        type: DataTypes.TEXT
    },
    admin_notes: {
        type: DataTypes.TEXT
    },
    shipping_address_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'addresses',
            key: 'address_id'
        }
    },
    billing_address_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'addresses',
            key: 'address_id'
        }
    },
    shipped_at: {
        type: DataTypes.DATE
    },
    delivered_at: {
        type: DataTypes.DATE
    },
    cancelled_at: {
        type: DataTypes.DATE
    }
}, {
    tableName: 'orders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['user_id'] },
        { fields: ['order_number'] },
        { fields: ['order_status'] },
        { fields: ['created_at'] }
    ]
});

module.exports = Order;
