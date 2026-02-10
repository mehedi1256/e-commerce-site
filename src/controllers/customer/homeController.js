const productService = require('../../services/productService');
const { Product, Category } = require('../../models');

exports.index = async (req, res, next) => {
  try {
    const featuredProducts = await Product.findAll({
      where: { is_featured: true, is_active: true },
      limit: 8,
      include: ['images']
    });

    const categories = await Category.findAll({
      where: { is_active: true, parent_category_id: null },
      limit: 6
    });

    res.render('customer/pages/home', {
      title: 'Home',
      featuredProducts,
      categories
    });
  } catch (error) {
    next(error);
  }
};
