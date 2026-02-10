const express = require('express');
const router = express.Router();
const { isAdmin, isAdminGuest, hasRole } = require('../middleware/auth');

// Controllers
const authController = require('../controllers/admin/authController');
const dashboardController = require('../controllers/admin/dashboardController');
const productController = require('../controllers/admin/productController');
const categoryController = require('../controllers/admin/categoryController');
const orderController = require('../controllers/admin/orderController');
const customerController = require('../controllers/admin/customerController');
const couponController = require('../controllers/admin/couponController');
const reviewController = require('../controllers/admin/reviewController');

// Auth
router.get('/login', isAdminGuest, authController.loginForm);
router.post('/login', isAdminGuest, authController.login);
router.get('/logout', authController.logout);

// Dashboard
router.get('/', isAdmin, dashboardController.index);
router.get('/dashboard', isAdmin, dashboardController.index);

// Products
router.get('/products', isAdmin, productController.list);
router.get('/products/create', isAdmin, hasRole('super_admin', 'admin'), productController.createForm);
router.post('/products', isAdmin, hasRole('super_admin', 'admin'), productController.create);
router.get('/products/:id/edit', isAdmin, hasRole('super_admin', 'admin'), productController.editForm);
router.post('/products/:id', isAdmin, hasRole('super_admin', 'admin'), productController.update);
router.post('/products/:id/delete', isAdmin, hasRole('super_admin', 'admin'), productController.delete);

// Categories
router.get('/categories', isAdmin, categoryController.list);
router.get('/categories/create', isAdmin, hasRole('super_admin', 'admin'), categoryController.createForm);
router.post('/categories', isAdmin, hasRole('super_admin', 'admin'), categoryController.create);
router.get('/categories/:id/edit', isAdmin, hasRole('super_admin', 'admin'), categoryController.editForm);
router.post('/categories/:id', isAdmin, hasRole('super_admin', 'admin'), categoryController.update);
router.post('/categories/:id/delete', isAdmin, hasRole('super_admin', 'admin'), categoryController.delete);

// Orders
router.get('/orders', isAdmin, orderController.list);
router.get('/orders/:id', isAdmin, orderController.detail);
router.post('/orders/:id/status', isAdmin, orderController.updateStatus);

// Customers
router.get('/customers', isAdmin, customerController.list);
router.get('/customers/:id', isAdmin, customerController.detail);

// Coupons
router.get('/coupons', isAdmin, couponController.list);
router.get('/coupons/create', isAdmin, hasRole('super_admin', 'admin'), couponController.createForm);
router.post('/coupons', isAdmin, hasRole('super_admin', 'admin'), couponController.create);
router.get('/coupons/:id/edit', isAdmin, hasRole('super_admin', 'admin'), couponController.editForm);
router.post('/coupons/:id', isAdmin, hasRole('super_admin', 'admin'), couponController.update);
router.post('/coupons/:id/delete', isAdmin, hasRole('super_admin', 'admin'), couponController.delete);

// Reviews
router.get('/reviews', isAdmin, reviewController.list);
router.post('/reviews/:id/approve', isAdmin, reviewController.approve);
router.post('/reviews/:id/reject', isAdmin, reviewController.reject);
router.post('/reviews/:id/delete', isAdmin, hasRole('super_admin', 'admin'), reviewController.delete);

module.exports = router;
