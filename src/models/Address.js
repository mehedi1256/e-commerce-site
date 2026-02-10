const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Address = sequelize.define('Address', {
    address_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'users',
            key: 'user_id'
        }
    },
    address_type: {
        type: DataTypes.ENUM('shipping', 'billing'),
        allowNull: false
    },
    is_default: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    full_name: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING(20)
    },
    street_address_1: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    street_address_2: {
        type: DataTypes.STRING(255)
    },
    city: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    state_province: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    postal_code: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    country: {
        type: DataTypes.STRING(100),
        allowNull: false
    }
}, {
    tableName: 'addresses',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['user_id'] }
    ]
});

module.exports = Address;
