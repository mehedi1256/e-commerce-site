const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Multer file upload errors
    if (err.code === 'LIMIT_FILE_SIZE') {
        req.flash('error', 'File size is too large. Maximum size is 5MB.');
        return res.redirect('back');
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        req.flash('error', 'Too many files uploaded.');
        return res.redirect('back');
    }

    // Sequelize validation errors
    if (err.name === 'SequelizeValidationError') {
        const messages = err.errors.map(e => e.message);
        req.flash('error', messages.join(', '));
        return res.redirect('back');
    }

    // Sequelize unique constraint errors
    if (err.name === 'SequelizeUniqueConstraintError') {
        req.flash('error', 'A record with this value already exists.');
        return res.redirect('back');
    }

    // Default error
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Something went wrong';

    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.status(statusCode).json({
            success: false,
            message: message
        });
    }

    res.status(statusCode).render('customer/pages/error', {
        message: message,
        statusCode: statusCode
    });
};

module.exports = errorHandler;
