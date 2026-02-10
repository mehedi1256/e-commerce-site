const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const AdminUser = sequelize.define('AdminUser', {
    admin_id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    full_name: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('super_admin', 'admin', 'editor'),
        defaultValue: 'admin'
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    last_login_at: {
        type: DataTypes.DATE
    }
}, {
    tableName: 'admin_users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['email'] }
    ]
});

// Instance methods
AdminUser.prototype.validatePassword = async function (password) {
    return await bcrypt.compare(password, this.password_hash);
};

// Class methods
AdminUser.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);
};

module.exports = AdminUser;
