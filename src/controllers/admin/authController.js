const { AdminUser } = require('../../models');

exports.loginForm = (req, res) => {
  res.render('admin/pages/login', {
    title: 'Admin Login',
    layout: false
  });
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const admin = await AdminUser.findOne({ where: { email } });

    if (!admin || !(await admin.validatePassword(password))) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/admin/login');
    }

    if (!admin.is_active) {
      req.flash('error', 'Your account has been deactivated');
      return res.redirect('/admin/login');
    }

    req.session.adminId = admin.admin_id;
    req.session.adminEmail = admin.email;
    req.session.adminRole = admin.role;
    
    await admin.update({ last_login_at: new Date() });

    req.flash('success', 'Welcome back!');
    res.redirect('/admin/dashboard');
  } catch (error) {
    next(error);
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
};
