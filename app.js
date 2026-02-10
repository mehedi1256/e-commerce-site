const express = require('express');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
require('dotenv').config();

const sessionConfig = require('./src/config/session');
const errorHandler = require('./src/middleware/errorHandler');
const customerRoutes = require('./src/routes/customer');
const adminRoutes = require('./src/routes/admin');

const app = express();

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false // Disable for development, configure properly for production
}));
app.use(cors());

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Method override for PUT and DELETE in forms
app.use(methodOverride('_method'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware
app.use(session(sessionConfig));

// Flash messages
app.use(flash());

// Global variables middleware
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.user = req.session.userId || null;
    res.locals.admin = req.session.adminId || null;
    res.locals.cartCount = req.session.cartCount || 0;
    res.locals.currentPath = req.path;
    res.locals.appName = process.env.APP_NAME || 'E-Commerce Store';
    next();
});

// Routes
app.use('/', customerRoutes);
app.use('/admin', adminRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).render('customer/pages/404', {
        title: 'Page Not Found'
    });
});

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;
