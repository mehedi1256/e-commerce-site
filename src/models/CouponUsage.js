const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const CouponUsage = sequelize.define('CouponUsage', {
    usage_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    coupon_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'coupons',
            key: 'coupon_id'
        }
    },
    user_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'users',
            key: 'user_id'
        }
    },
    order_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'orders',
            key: 'order_id'
        }
    },
    discount_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    used_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'coupon_usage',
    timestamps: false,
    indexes: [
        { fields: ['coupon_id'] },
        { fields: ['user_id'] }
    ]
});

module.exports = CouponUsage;
