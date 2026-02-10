const userService = require('../../services/userService');
const { registerValidation, loginValidation, validate } = require('../../middleware/validation');

exports.loginForm = (req, res) => {
  res.render('customer/pages/login', {
    title: 'Login'
  });
};

exports.login = [
  ...loginValidation,
  validate,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await userService.authenticateUser(email, password);

      if (!user) {
        req.flash('error', 'Invalid email or password');
        return res.redirect('/login');
      }

      if (!user.is_active) {
        req.flash('error', 'Your account has been deactivated');
        return res.redirect('/login');
      }

      req.session.userId = user.user_id;
      req.session.userEmail = user.email;
      req.flash('success', 'Welcome back!');
      res.redirect('/account');
    } catch (error) {
      next(error);
    }
  }
];

exports.registerForm = (req, res) => {
  res.render('customer/pages/register', {
    title: 'Register'
  });
};

exports.register = [
  ...registerValidation,
  validate,
  async (req, res, next) => {
    try {
      const { first_name, last_name, email, password, phone } = req.body;

      const existingUser = await userService.getUserByEmail(email);
      if (existingUser) {
        req.flash('error', 'Email already registered');
        return res.redirect('/register');
      }

      const user = await userService.createUser({
        first_name,
        last_name,
        email,
        password,
        phone
      });

      req.session.userId = user.user_id;
      req.session.userEmail = user.email;
      req.flash('success', 'Registration successful!');
      res.redirect('/account');
    } catch (error) {
      next(error);
    }
  }
];

exports.logout = (req, res) => {
  req.session.destroy();
  req.flash('success', 'Logged out successfully');
  res.redirect('/');
};
