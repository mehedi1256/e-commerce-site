const { body, validationResult } = require('express-validator');

// Validation middleware to check for errors
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map(err => err.msg);
        req.flash('error', errorMessages.join(', '));
        return res.redirect('back');
    }
    next();
};

// User registration validation
const registerValidation = [
    body('first_name')
        .trim()
        .notEmpty().withMessage('First name is required')
        .isLength({ min: 2, max: 100 }).withMessage('First name must be between 2 and 100 characters'),
    body('last_name')
        .trim()
        .notEmpty().withMessage('Last name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Last name must be between 2 and 100 characters'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email address')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('confirm_password')
        .notEmpty().withMessage('Please confirm your password')
        .custom((value, { req }) => value === req.body.password).withMessage('Passwords do not match')
];

// User login validation
const loginValidation = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email address')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required')
];

// Address validation
const addressValidation = [
    body('full_name')
        .trim()
        .notEmpty().withMessage('Full name is required'),
    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required'),
    body('street_address_1')
        .trim()
        .notEmpty().withMessage('Street address is required'),
    body('city')
        .trim()
        .notEmpty().withMessage('City is required'),
    body('state_province')
        .trim()
        .notEmpty().withMessage('State/Province is required'),
    body('postal_code')
        .trim()
        .notEmpty().withMessage('Postal code is required'),
    body('country')
        .trim()
        .notEmpty().withMessage('Country is required')
];

// Product validation
const productValidation = [
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required')
        .isLength({ max: 255 }).withMessage('Product name is too long'),
    body('sku')
        .trim()
        .notEmpty().withMessage('SKU is required')
        .isLength({ max: 100 }).withMessage('SKU is too long'),
    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('stock_quantity')
        .notEmpty().withMessage('Stock quantity is required')
        .isInt({ min: 0 }).withMessage('Stock quantity must be a positive integer')
];

// Category validation
const categoryValidation = [
    body('name')
        .trim()
        .notEmpty().withMessage('Category name is required')
        .isLength({ max: 200 }).withMessage('Category name is too long')
];

// Coupon validation
const couponValidation = [
    body('code')
        .trim()
        .notEmpty().withMessage('Coupon code is required')
        .isLength({ max: 50 }).withMessage('Coupon code is too long')
        .matches(/^[A-Z0-9_-]+$/).withMessage('Coupon code can only contain uppercase letters, numbers, hyphens and underscores'),
    body('discount_type')
        .notEmpty().withMessage('Discount type is required')
        .isIn(['percentage', 'fixed_amount']).withMessage('Invalid discount type'),
    body('discount_value')
        .notEmpty().withMessage('Discount value is required')
        .isFloat({ min: 0 }).withMessage('Discount value must be a positive number')
];

// Review validation
const reviewValidation = [
    body('rating')
        .notEmpty().withMessage('Rating is required')
        .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('title')
        .optional()
        .trim()
        .isLength({ max: 200 }).withMessage('Title is too long'),
    body('comment')
        .optional()
        .trim()
];

module.exports = {
    validate,
    registerValidation,
    loginValidation,
    addressValidation,
    productValidation,
    categoryValidation,
    couponValidation,
    reviewValidation
};
