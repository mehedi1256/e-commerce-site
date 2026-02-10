const productService = require('../../services/productService');
const { Product, Category } = require('../../models');
const { generateUniqueSlug } = require('../../utils/slugify');
const upload = require('../../middleware/upload');

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const result = await productService.getAllProducts({
      page,
      limit: 20,
      isActive: req.query.status === 'inactive' ? false : undefined
    });

    res.render('admin/pages/products/list', {
      title: 'Products',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

exports.createForm = async (req, res, next) => {
  try {
    const categories = await Category.findAll({ where: { is_active: true } });

    res.render('admin/pages/products/create', {
      title: 'Create Product',
      categories
    });
  } catch (error) {
    next(error);
  }
};

exports.create = [
  upload.array('images', 5),
  async (req, res, next) => {
    try {
      const slug = await generateUniqueSlug(req.body.name, async (slug) => {
        const existing = await Product.findOne({ where: { slug } });
        return !!existing;
      });

      const product = await productService.createProduct({
        ...req.body,
        slug
      });

      req.flash('success', 'Product created successfully');
      res.redirect('/admin/products');
    } catch (error) {
      next(error);
    }
  }
];

exports.editForm = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: ['images', 'variants', 'category']
    });

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/admin/products');
    }

    const categories = await Category.findAll({ where: { is_active: true } });

    res.render('admin/pages/products/edit', {
      title: 'Edit Product',
      product,
      categories
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    await productService.updateProduct(req.params.id, req.body);

    req.flash('success', 'Product updated successfully');
    res.redirect('/admin/products');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);

    req.flash('success', 'Product deleted successfully');
    res.redirect('/admin/products');
  } catch (error) {
    next(error);
  }
};
