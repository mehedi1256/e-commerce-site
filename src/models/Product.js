const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Product = sequelize.define('Product', {
    product_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    category_id: {
        type: DataTypes.BIGINT,
        references: {
            model: 'categories',
            key: 'category_id'
        }
    },
    sku: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.TEXT
    },
    short_description: {
        type: DataTypes.STRING(500)
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    compare_at_price: {
        type: DataTypes.DECIMAL(10, 2)
    },
    cost_price: {
        type: DataTypes.DECIMAL(10, 2)
    },
    stock_quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    low_stock_threshold: {
        type: DataTypes.INTEGER,
        defaultValue: 10
    },
    weight: {
        type: DataTypes.DECIMAL(8, 2)
    },
    dimensions: {
        type: DataTypes.STRING(100)
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    is_featured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    meta_title: {
        type: DataTypes.STRING(200)
    },
    meta_description: {
        type: DataTypes.STRING(500)
    },
    view_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['category_id'] },
        { fields: ['sku'] },
        { fields: ['slug'] },
        { fields: ['is_active'] }
    ]
});

module.exports = Product;
