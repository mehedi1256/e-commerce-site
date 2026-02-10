const userService = require('../../services/userService');
const orderService = require('../../services/orderService');
const { Address } = require('../../models');

exports.dashboard = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.session.userId);
    const { orders } = await orderService.getUserOrders(req.session.userId, { limit: 5 });

    res.render('customer/pages/account/dashboard', {
      title: 'My Account',
      user,
      recentOrders: orders
    });
  } catch (error) {
    next(error);
  }
};

exports.orders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const result = await orderService.getUserOrders(req.session.userId, { page });

    res.render('customer/pages/account/orders', {
      title: 'My Orders',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

exports.orderDetail = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

    if (!order || order.user_id !== req.session.userId) {
      return res.status(404).render('customer/pages/404', {
        title: 'Order Not Found'
      });
    }

    res.render('customer/pages/account/order-detail', {
      title: `Order #${order.order_number}`,
      order
    });
  } catch (error) {
    next(error);
  }
};

exports.profile = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.session.userId);

    res.render('customer/pages/account/profile', {
      title: 'My Profile',
      user
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { first_name, last_name, phone } = req.body;
    await userService.updateUser(req.session.userId, {
      first_name,
      last_name,
      phone
    });

    req.flash('success', 'Profile updated successfully');
    res.redirect('/account/profile');
  } catch (error) {
    next(error);
  }
};

exports.addresses = async (req, res, next) => {
  try {
    const addresses = await Address.findAll({
      where: { user_id: req.session.userId }
    });

    res.render('customer/pages/account/addresses', {
      title: 'My Addresses',
      addresses
    });
  } catch (error) {
    next(error);
  }
};

exports.addAddress = async (req, res, next) => {
  try {
    await Address.create({
      user_id: req.session.userId,
      ...req.body
    });

    req.flash('success', 'Address added successfully');
    res.redirect('/account/addresses');
  } catch (error) {
    next(error);
  }
};
