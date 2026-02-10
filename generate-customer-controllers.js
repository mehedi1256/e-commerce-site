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

// Customer Controllers
const homeControllerContent = `const productService = require('../../services/productService');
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
`;

const productControllerContent = `const productService = require('../../services/productService');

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
`;

const cartControllerContent = `const cartService = require('../../services/cartService');

exports.index = async (req, res, next) => {
  try {
    const cart = await cartService.getOrCreateCart(req.session.userId, req.session.id);
    const cartWithItems = await cartService.getCartWithItems(cart.cart_id);
    const total = await cartService.getCartTotal(cart.cart_id);

    res.render('customer/pages/cart', {
      title: 'Shopping Cart',
      cart: cartWithItems,
      total
    });
  } catch (error) {
    next(error);
  }
};

exports.add = async (req, res, next) => {
  try {
    const { product_id, variant_id, quantity, price } = req.body;
    const cart = await cartService.getOrCreateCart(req.session.userId, req.session.id);
    
    await cartService.addToCart(
      cart.cart_id,
      product_id,
      variant_id,
      parseInt(quantity),
      parseFloat(price)
    );

    const cartWithItems = await cartService.getCartWithItems(cart.cart_id);
    req.session.cartCount = cartWithItems.items ? cartWithItems.items.length : 0;

    req.flash('success', 'Product added to cart');
    res.redirect('/cart');
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    await cartService.updateCartItem(req.params.id, parseInt(quantity));
    
    req.flash('success', 'Cart updated');
    res.redirect('/cart');
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await cartService.removeCartItem(req.params.id);
    
    req.flash('success', 'Item removed from cart');
    res.redirect('/cart');
  } catch (error) {
    next(error);
  }
};
`;

const authControllerContent = `const userService = require('../../services/userService');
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
`;

const checkoutControllerContent = `const orderService = require('../../services/orderService');
const cartService = require('../../services/cartService');
const { Address } = require('../../models');

exports.index = async (req, res, next) => {
  try {
    const cart = await cartService.getOrCreateCart(req.session.userId, req.session.id);
    const cartWithItems = await cartService.getCartWithItems(cart.cart_id);
    const total = await cartService.getCartTotal(cart.cart_id);

    if (!cartWithItems.items || cartWithItems.items.length === 0) {
      req.flash('error', 'Your cart is empty');
      return res.redirect('/cart');
    }

    const addresses = await Address.findAll({
      where: { user_id: req.session.userId }
    });

    res.render('customer/pages/checkout', {
      title: 'Checkout',
      cart: cartWithItems,
      total,
      addresses
    });
  } catch (error) {
    next(error);
  }
};

exports.process = async (req, res, next) => {
  try {
    const { shipping_address_id, billing_address_id, payment_method } = req.body;
    
    const cart = await cartService.getOrCreateCart(req.session.userId, req.session.id);
    const cartWithItems = await cartService.getCartWithItems(cart.cart_id);
    const subtotal = await cartService.getCartTotal(cart.cart_id);

    const order = await orderService.createOrder({
      user_id: req.session.userId,
      subtotal,
      shipping_address_id,
      billing_address_id,
      payment_method,
      shipping_amount: 10, // Fixed shipping for now
      tax_rate: 0.1 // 10% tax
    });

    const orderItems = cartWithItems.items.map(item => ({
      product_id: item.product_id,
      variant_id: item.variant_id,
      product_name: item.product.name,
      variant_name: item.variant ? item.variant.variant_name : null,
      sku: item.variant ? item.variant.sku : item.product.sku,
      quantity: item.quantity,
      unit_price: item.price
    }));

    await orderService.createOrderItems(order.order_id, orderItems);
    await cartService.clearCart(cart.cart_id);
    req.session.cartCount = 0;

    res.redirect(\`/order-confirmation/\${order.order_number}\`);
  } catch (error) {
    next(error);
  }
};

exports.confirmation = async (req, res, next) => {
  try {
    const { Order } = require('../../models');
    const order = await Order.findOne({
      where: { order_number: req.params.orderNumber },
      include: ['items', 'shippingAddress']
    });

    if (!order || order.user_id !== req.session.userId) {
      return res.status(404).render('customer/pages/404', {
        title: 'Order Not Found'
      });
    }

    res.render('customer/pages/order-confirmation', {
      title: 'Order Confirmation',
      order
    });
  } catch (error) {
    next(error);
  }
};
`;

const accountControllerContent = `const userService = require('../../services/userService');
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
      title: \`Order #\${order.order_number}\`,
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
`;

// Write customer controllers
writeFile(path.join(__dirname, 'src/controllers/customer/homeController.js'), homeControllerContent);
writeFile(path.join(__dirname, 'src/controllers/customer/productController.js'), productControllerContent);
writeFile(path.join(__dirname, 'src/controllers/customer/cartController.js'), cartControllerContent);
writeFile(path.join(__dirname, 'src/controllers/customer/authController.js'), authControllerContent);
writeFile(path.join(__dirname, 'src/controllers/customer/checkoutController.js'), checkoutControllerContent);
writeFile(path.join(__dirname, 'src/controllers/customer/accountController.js'), accountControllerContent);

console.log('\\n✓ All customer controllers generated successfully!');
