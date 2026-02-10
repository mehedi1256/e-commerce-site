const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Coupon = sequelize.define('Coupon', {
    coupon_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    code: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.STRING(255)
    },
    discount_type: {
        type: DataTypes.ENUM('percentage', 'fixed_amount'),
        allowNull: false
    },
    discount_value: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    min_purchase_amount: {
        type: DataTypes.DECIMAL(10, 2)
    },
    max_discount_amount: {
        type: DataTypes.DECIMAL(10, 2)
    },
    usage_limit: {
        type: DataTypes.INTEGER
    },
    usage_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    valid_from: {
        type: DataTypes.DATE
    },
    valid_until: {
        type: DataTypes.DATE
    }
}, {
    tableName: 'coupons',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['code'] },
        { fields: ['is_active'] }
    ]
});

module.exports = Coupon;
