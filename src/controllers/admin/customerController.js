const { User, Order } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;

    const { count, rows } = await User.findAndCountAll({
      limit: 20,
      offset: (page - 1) * 20,
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/customers/list', {
      title: 'Customers',
      customers: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / 20)
    });
  } catch (error) {
    next(error);
  }
};

exports.detail = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: ['addresses']
    });

    if (!user) {
      req.flash('error', 'Customer not found');
      return res.redirect('/admin/customers');
    }

    const orders = await Order.findAll({
      where: { user_id: user.user_id },
      limit: 10,
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/customers/detail', {
      title: `Customer: ${user.getFullName()}`,
      customer: user,
      orders
    });
  } catch (error) {
    next(error);
  }
};
