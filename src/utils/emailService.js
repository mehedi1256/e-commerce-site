const nodemailer = require('nodemailer');
require('dotenv').config();

// Create reusable transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

/**
 * Send email
 * @param {object} options - Email options
 * @returns {Promise} - Send result
 */
const sendEmail = async (options) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_FROM || process.env.SMTP_USER,
            to: options.to,
            subject: options.subject,
            html: options.html,
            text: options.text
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};

/**
 * Send order confirmation email
 * @param {object} order - Order object
 * @param {object} user - User object
 */
const sendOrderConfirmation = async (order, user) => {
    const html = `
    <h1>Order Confirmation</h1>
    <p>Dear ${user.first_name},</p>
    <p>Thank you for your order! Your order number is <strong>${order.order_number}</strong>.</p>
    <h2>Order Details:</h2>
    <p>Subtotal: $${order.subtotal}</p>
    <p>Shipping: $${order.shipping_amount}</p>
    <p>Tax: $${order.tax_amount}</p>
    <p>Discount: -$${order.discount_amount}</p>
    <p><strong>Total: $${order.total_amount}</strong></p>
    <p>We'll send you another email when your order ships.</p>
    <p>Thank you for shopping with us!</p>
  `;

    await sendEmail({
        to: user.email,
        subject: `Order Confirmation - ${order.order_number}`,
        html: html
    });
};

/**
 * Send password reset email
 * @param {string} email - User email
 * @param {string} resetToken - Password reset token
 */
const sendPasswordReset = async (email, resetToken) => {
    const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;

    const html = `
    <h1>Password Reset Request</h1>
    <p>You requested to reset your password.</p>
    <p>Click the link below to reset your password:</p>
    <a href="${resetUrl}">${resetUrl}</a>
    <p>If you didn't request this, please ignore this email.</p>
    <p>This link will expire in 1 hour.</p>
  `;

    await sendEmail({
        to: email,
        subject: 'Password Reset Request',
        html: html
    });
};

module.exports = {
    sendEmail,
    sendOrderConfirmation,
    sendPasswordReset
};
