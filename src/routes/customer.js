const express = require('express');
const router = express.Router();
const { isAuthenticated, isGuest } = require('../middleware/auth');

// Controllers
const homeController = require('../controllers/customer/homeController');
const productController = require('../controllers/customer/productController');
const cartController = require('../controllers/customer/cartController');
const checkoutController = require('../controllers/customer/checkoutController');
const authController = require('../controllers/customer/authController');
const accountController = require('../controllers/customer/accountController');

// Home
router.get('/', homeController.index);

// Products
router.get('/products', productController.list);
router.get('/products/:slug', productController.detail);

// Cart
router.get('/cart', cartController.index);
router.post('/cart/add', cartController.add);
router.post('/cart/update/:id', cartController.update);
router.post('/cart/remove/:id', cartController.remove);

// Checkout
router.get('/checkout', isAuthenticated, checkoutController.index);
router.post('/checkout', isAuthenticated, checkoutController.process);
router.get('/order-confirmation/:orderNumber', isAuthenticated, checkoutController.confirmation);

// Auth
router.get('/login', isGuest, authController.loginForm);
router.post('/login', isGuest, authController.login);
router.get('/register', isGuest, authController.registerForm);
router.post('/register', isGuest, authController.register);
router.get('/logout', authController.logout);

// Account
router.get('/account', isAuthenticated, accountController.dashboard);
router.get('/account/orders', isAuthenticated, accountController.orders);
router.get('/account/orders/:id', isAuthenticated, accountController.orderDetail);
router.get('/account/profile', isAuthenticated, accountController.profile);
router.post('/account/profile', isAuthenticated, accountController.updateProfile);
router.get('/account/addresses', isAuthenticated, accountController.addresses);
router.post('/account/addresses', isAuthenticated, accountController.addAddress);

module.exports = router;
