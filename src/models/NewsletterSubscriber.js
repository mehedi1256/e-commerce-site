const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const NewsletterSubscriber = sequelize.define('NewsletterSubscriber', {
    subscriber_id: {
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
    is_subscribed: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    subscribed_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    unsubscribed_at: {
        type: DataTypes.DATE
    }
}, {
    tableName: 'newsletter_subscribers',
    timestamps: false,
    indexes: [
        { fields: ['email'] }
    ]
});

module.exports = NewsletterSubscriber;
