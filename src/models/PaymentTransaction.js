const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const PaymentTransaction = sequelize.define('PaymentTransaction', {
    transaction_id: {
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
    transaction_reference: {
        type: DataTypes.STRING(255)
    },
    payment_gateway: {
        type: DataTypes.STRING(50)
    },
    payment_method: {
        type: DataTypes.STRING(50)
    },
    amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    currency: {
        type: DataTypes.STRING(3),
        defaultValue: 'USD'
    },
    status: {
        type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
        allowNull: false
    },
    gateway_response: {
        type: DataTypes.JSON
    }
}, {
    tableName: 'payment_transactions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['order_id'] },
        { fields: ['transaction_reference'] }
    ]
});

module.exports = PaymentTransaction;
