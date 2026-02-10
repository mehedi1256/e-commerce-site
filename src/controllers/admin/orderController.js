const orderService = require('../../services/orderService');
const { Order } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const status = req.query.status;

    const where = {};
    if (status) where.order_status = status;

    const { count, rows } = await Order.findAndCountAll({
      where,
      include: ['user'],
      limit: 20,
      offset: (page - 1) * 20,
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/orders/list', {
      title: 'Orders',
      orders: rows,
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
    const order = await orderService.getOrderById(req.params.id);

    if (!order) {
      req.flash('error', 'Order not found');
      return res.redirect('/admin/orders');
    }

    res.render('admin/pages/orders/detail', {
      title: `Order #${order.order_number}`,
      order
    });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    await orderService.updateOrderStatus(req.params.id, status);

    req.flash('success', 'Order status updated');
    res.redirect(`/admin/orders/${req.params.id}`);
  } catch (error) {
    next(error);
  }
};
