#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function writeFile(filePath, content) {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, content);
    console.log(`✓ Created: ${filePath}`);
}

// Admin Controllers
const authControllerContent = `const { AdminUser } = require('../../models');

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
`;

const dashboardControllerContent = `const { Order, Product, User } = require('../../models');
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
`;

const productControllerContent = `const productService = require('../../services/productService');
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
`;

const categoryControllerContent = `const { Category } = require('../../models');
const { generateUniqueSlug } = require('../../utils/slugify');

exports.list = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      include: [{ model: Category, as: 'parent' }],
      order: [['display_order', 'ASC']]
    });

    res.render('admin/pages/categories/list', {
      title: 'Categories',
      categories
    });
  } catch (error) {
    next(error);
  }
};

exports.createForm = async (req, res, next) => {
  try {
    const parentCategories = await Category.findAll({
      where: { parent_category_id: null }
    });

    res.render('admin/pages/categories/create', {
      title: 'Create Category',
      parentCategories
    });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const slug = await generateUniqueSlug(req.body.name, async (slug) => {
      const existing = await Category.findOne({ where: { slug } });
      return !!existing;
    });

    await Category.create({
      ...req.body,
      slug
    });

    req.flash('success', 'Category created successfully');
    res.redirect('/admin/categories');
  } catch (error) {
    next(error);
  }
};

exports.editForm = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    
    if (!category) {
      req.flash('error', 'Category not found');
      return res.redirect('/admin/categories');
    }

    const parentCategories = await Category.findAll({
      where: { parent_category_id: null }
    });

    res.render('admin/pages/categories/edit', {
      title: 'Edit Category',
      category,
      parentCategories
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    await category.update(req.body);

    req.flash('success', 'Category updated successfully');
    res.redirect('/admin/categories');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    await category.destroy();

    req.flash('success', 'Category deleted successfully');
    res.redirect('/admin/categories');
  } catch (error) {
    next(error);
  }
};
`;

const orderControllerContent = `const orderService = require('../../services/orderService');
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
      title: \`Order #\${order.order_number}\`,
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
    res.redirect(\`/admin/orders/\${req.params.id}\`);
  } catch (error) {
    next(error);
  }
};
`;

const customerControllerContent = `const { User, Order } = require('../../models');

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
      title: \`Customer: \${user.getFullName()}\`,
      customer: user,
      orders
    });
  } catch (error) {
    next(error);
  }
};
`;

const couponControllerContent = `const { Coupon } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const coupons = await Coupon.findAll({
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/coupons/list', {
      title: 'Coupons',
      coupons
    });
  } catch (error) {
    next(error);
  }
};

exports.createForm = (req, res) => {
  res.render('admin/pages/coupons/create', {
    title: 'Create Coupon'
  });
};

exports.create = async (req, res, next) => {
  try {
    await Coupon.create(req.body);

    req.flash('success', 'Coupon created successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};

exports.editForm = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);

    if (!coupon) {
      req.flash('error', 'Coupon not found');
      return res.redirect('/admin/coupons');
    }

    res.render('admin/pages/coupons/edit', {
      title: 'Edit Coupon',
      coupon
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    await coupon.update(req.body);

    req.flash('success', 'Coupon updated successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    await coupon.destroy();

    req.flash('success', 'Coupon deleted successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};
`;

const reviewControllerContent = `const { Review, Product, User } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'user' }
      ],
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/reviews/list', {
      title: 'Reviews',
      reviews
    });
  } catch (error) {
    next(error);
  }
};

exports.approve = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.update({ is_approved: true });

    req.flash('success', 'Review approved');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};

exports.reject = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.update({ is_approved: false });

    req.flash('success', 'Review rejected');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.destroy();

    req.flash('success', 'Review deleted');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};
`;

// Write admin controllers
writeFile(path.join(__dirname, 'src/controllers/admin/authController.js'), authControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/dashboardController.js'), dashboardControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/productController.js'), productControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/categoryController.js'), categoryControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/orderController.js'), orderControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/customerController.js'), customerControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/couponController.js'), couponControllerContent);
writeFile(path.join(__dirname, 'src/controllers/admin/reviewController.js'), reviewControllerContent);

console.log('\\n✓ All admin controllers generated successfully!');
