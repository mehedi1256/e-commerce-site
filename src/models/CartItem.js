const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const CartItem = sequelize.define('CartItem', {
    cart_item_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    cart_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'carts',
            key: 'cart_id'
        }
    },
    product_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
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
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'cart_items',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['cart_id'] }
    ]
});

module.exports = CartItem;
