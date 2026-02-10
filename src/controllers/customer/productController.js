const productService = require('../../services/productService');

exports.list = async (req, res, next) => {
  try {
    const { page = 1, category, search, minPrice, maxPrice } = req.query;
    
    const result = await productService.getAllProducts({
      page: parseInt(page),
      limit: 12,
      category,
      search,
      minPrice,
      maxPrice
    });

    res.render('customer/pages/products', {
      title: 'Products',
      ...result,
      query: req.query
    });
  } catch (error) {
    next(error);
  }
};

exports.detail = async (req, res, next) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    
    if (!product) {
      return res.status(404).render('customer/pages/404', {
        title: 'Product Not Found'
      });
    }

    await productService.incrementViewCount(product.product_id);

    res.render('customer/pages/product-detail', {
      title: product.name,
      product
    });
  } catch (error) {
    next(error);
  }
};
