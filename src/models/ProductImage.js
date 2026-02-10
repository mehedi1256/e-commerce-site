const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProductImage = sequelize.define('ProductImage', {
    image_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    product_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'products',
            key: 'product_id'
        }
    },
    image_url: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    alt_text: {
        type: DataTypes.STRING(255)
    },
    display_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    is_primary: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: 'product_images',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        { fields: ['product_id'] }
    ]
});

module.exports = ProductImage;
