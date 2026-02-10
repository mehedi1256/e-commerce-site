const { Order, Product, User } = require('../../models');
const { Op } = require('sequelize');

exports.index = async (req, res, next) => {
  try {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const totalOrders = await Order.count();
    const totalProducts = await Product.count();
    const totalCustomers = await User.count();
    
    const monthlyRevenue = await Order.sum('total_amount', {
      where: {
        created_at: { [Op.gte]: startOfMonth },
        payment_status: 'paid'
      }
    });

    const recentOrders = await Order.findAll({
      limit: 10,
      order: [['created_at', 'DESC']],
      include: ['user']
    });

    const lowStockProducts = await Product.findAll({
      where: {
        stock_quantity: { [Op.lte]: sequelize.col('low_stock_threshold') }
      },
      limit: 10
    });

    res.render('admin/pages/dashboard', {
      title: 'Dashboard',
      stats: {
        totalOrders,
        totalProducts,
        totalCustomers,
        monthlyRevenue: monthlyRevenue || 0
      },
      recentOrders,
      lowStockProducts
    });
  } catch (error) {
    next(error);
  }
};
