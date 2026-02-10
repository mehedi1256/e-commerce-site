#!/usr/bin/env node

/**
 * This script generates all the essential files for the e-commerce project
 * Run with: node generate-files.js
 */

const fs = require('fs');
const path = require('path');

// Helper function to create directory if it doesn't exist
function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// Helper function to write file
function writeFile(filePath, content) {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, content);
    console.log(`✓ Created: ${filePath}`);
}

// Generate Service Files
const userServiceContent = `const { User, Address } = require('../models');

class UserService {
  async createUser(userData) {
    const passwordHash = await User.hashPassword(userData.password);
    return await User.create({
      ...userData,
      password_hash: passwordHash
    });
  }

  async getUserById(userId) {
    return await User.findByPk(userId, {
      include: [{ model: Address, as: 'addresses' }]
    });
  }

  async getUserByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async updateUser(userId, userData) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');
    return await user.update(userData);
  }

  async authenticateUser(email, password) {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await user.validatePassword(password);
    return isValid ? user : null;
  }
}

module.exports = new UserService();
`;

const productServiceContent = `const { Product, ProductImage, ProductVariant, Category } = require('../models');
const { Op } = require('sequelize');

class ProductService {
  async getAllProducts(options = {}) {
    const { page = 1, limit = 12, category, search, minPrice, maxPrice, isActive = true } = options;
    const offset = (page - 1) * limit;

    const where = { is_active: isActive };
    
    if (category) where.category_id = category;
    if (search) where.name = { [Op.like]: \`%\${search}%\` };
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = minPrice;
      if (maxPrice) where.price[Op.lte] = maxPrice;
    }

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [
        { model: ProductImage, as: 'images', where: { is_primary: true }, required: false },
        { model: Category, as: 'category' }
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return {
      products: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit)
    };
  }

  async getProductBySlug(slug) {
    return await Product.findOne({
      where: { slug },
      include: [
        { model: ProductImage, as: 'images' },
        { model: ProductVariant, as: 'variants' },
        { model: Category, as: 'category' }
      ]
    });
  }

  async createProduct(productData) {
    return await Product.create(productData);
  }

  async updateProduct(productId, productData) {
    const product = await Product.findByPk(productId);
    if (!product) throw new Error('Product not found');
    return await product.update(productData);
  }

  async deleteProduct(productId) {
    const product = await Product.findByPk(productId);
    if (!product) throw new Error('Product not found');
    return await product.destroy();
  }

  async incrementViewCount(productId) {
    const product = await Product.findByPk(productId);
    if (product) {
      await product.increment('view_count');
    }
  }
}

module.exports = new ProductService();
`;

const cartServiceContent = `const { Cart, CartItem, Product, ProductVariant } = require('../models');

class CartService {
  async getOrCreateCart(userId, sessionId) {
    let cart;
    
    if (userId) {
      cart = await Cart.findOne({ where: { user_id: userId } });
    } else if (sessionId) {
      cart = await Cart.findOne({ where: { session_id: sessionId } });
    }

    if (!cart) {
      cart = await Cart.create({
        user_id: userId || null,
        session_id: sessionId || null
      });
    }

    return cart;
  }

  async getCartWithItems(cartId) {
    return await Cart.findByPk(cartId, {
      include: [{
        model: CartItem,
        as: 'items',
        include: [
          { model: Product, as: 'product' },
          { model: ProductVariant, as: 'variant' }
        ]
      }]
    });
  }

  async addToCart(cartId, productId, variantId, quantity, price) {
    const existingItem = await CartItem.findOne({
      where: { cart_id: cartId, product_id: productId, variant_id: variantId || null }
    });

    if (existingItem) {
      return await existingItem.update({
        quantity: existingItem.quantity + quantity
      });
    }

    return await CartItem.create({
      cart_id: cartId,
      product_id: productId,
      variant_id: variantId || null,
      quantity,
      price
    });
  }

  async updateCartItem(cartItemId, quantity) {
    const item = await CartItem.findByPk(cartItemId);
    if (!item) throw new Error('Cart item not found');
    
    if (quantity <= 0) {
      return await item.destroy();
    }
    
    return await item.update({ quantity });
  }

  async removeCartItem(cartItemId) {
    const item = await CartItem.findByPk(cartItemId);
    if (!item) throw new Error('Cart item not found');
    return await item.destroy();
  }

  async clearCart(cartId) {
    return await CartItem.destroy({ where: { cart_id: cartId } });
  }

  async getCartTotal(cartId) {
    const cart = await this.getCartWithItems(cartId);
    let total = 0;
    
    if (cart && cart.items) {
      cart.items.forEach(item => {
        total += parseFloat(item.price) * item.quantity;
      });
    }
    
    return total;
  }
}

module.exports = new CartService();
`;

const orderServiceContent = `const { Order, OrderItem, User, Address } = require('../models');
const { generateOrderNumber } = require('../utils/orderNumber');
const { calculateOrderTotals } = require('../utils/priceCalculator');

class OrderService {
  async createOrder(orderData) {
    const orderNumber = generateOrderNumber();
    
    const totals = calculateOrderTotals(
      orderData.subtotal,
      orderData.shipping_amount || 0,
      orderData.discount_amount || 0,
      orderData.tax_rate || 0
    );

    const order = await Order.create({
      ...orderData,
      order_number: orderNumber,
      ...totals
    });

    return order;
  }

  async createOrderItems(orderId, items) {
    const orderItems = items.map(item => ({
      order_id: orderId,
      product_id: item.product_id,
      variant_id: item.variant_id || null,
      product_name: item.product_name,
      variant_name: item.variant_name || null,
      sku: item.sku,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: item.unit_price * item.quantity
    }));

    return await OrderItem.bulkCreate(orderItems);
  }

  async getOrderById(orderId) {
    return await Order.findByPk(orderId, {
      include: [
        { model: User, as: 'user' },
        { model: OrderItem, as: 'items' },
        { model: Address, as: 'shippingAddress' },
        { model: Address, as: 'billingAddress' }
      ]
    });
  }

  async getUserOrders(userId, options = {}) {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    const { count, rows } = await Order.findAndCountAll({
      where: { user_id: userId },
      include: [{ model: OrderItem, as: 'items' }],
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });

    return {
      orders: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit)
    };
  }

  async updateOrderStatus(orderId, status) {
    const order = await Order.findByPk(orderId);
    if (!order) throw new Error('Order not found');

    const updateData = { order_status: status };
    
    if (status === 'shipped') updateData.shipped_at = new Date();
    if (status === 'delivered') updateData.delivered_at = new Date();
    if (status === 'cancelled') updateData.cancelled_at = new Date();

    return await order.update(updateData);
  }

  async updatePaymentStatus(orderId, status) {
    const order = await Order.findByPk(orderId);
    if (!order) throw new Error('Order not found');
    return await order.update({ payment_status: status });
  }
}

module.exports = new OrderService();
`;

// Write service files
writeFile(path.join(__dirname, 'src/services/userService.js'), userServiceContent);
writeFile(path.join(__dirname, 'src/services/productService.js'), productServiceContent);
writeFile(path.join(__dirname, 'src/services/cartService.js'), cartServiceContent);
writeFile(path.join(__dirname, 'src/services/orderService.js'), orderServiceContent);

console.log('\\n✓ All service files generated successfully!');
console.log('\\nNext steps:');
console.log('1. Copy .env.example to .env and configure your database');
console.log('2. Run: npm install');
console.log('3. Create database: CREATE DATABASE ecommerce_db;');
console.log('4. Run migrations: npm run db:migrate');
console.log('5. Run seeders: npm run db:seed');
console.log('6. Start server: npm run dev');
