// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    req.flash('error', 'Please login to continue');
    res.redirect('/login');
};

// Middleware to check if user is a guest (not authenticated)
const isGuest = (req, res, next) => {
    if (req.session && req.session.userId) {
        return res.redirect('/account');
    }
    next();
};

// Middleware to check if admin is authenticated
const isAdmin = (req, res, next) => {
    if (req.session && req.session.adminId) {
        return next();
    }
    req.flash('error', 'Please login as admin to continue');
    res.redirect('/admin/login');
};

// Middleware to check if admin is a guest (not authenticated)
const isAdminGuest = (req, res, next) => {
    if (req.session && req.session.adminId) {
        return res.redirect('/admin/dashboard');
    }
    next();
};

// Middleware to check admin role
const hasRole = (...roles) => {
    return (req, res, next) => {
        if (!req.session || !req.session.adminRole) {
            return res.status(403).render('admin/pages/error', {
                message: 'Access denied',
                statusCode: 403
            });
        }

        if (roles.includes(req.session.adminRole)) {
            return next();
        }

        res.status(403).render('admin/pages/error', {
            message: 'You do not have permission to access this resource',
            statusCode: 403
        });
    };
};

module.exports = {
    isAuthenticated,
    isGuest,
    isAdmin,
    isAdminGuest,
    hasRole
};
