const { sequelize } = require('../config/database');

// Import all models
const User = require('./User');
const Address = require('./Address');
const Category = require('./Category');
const Product = require('./Product');
const ProductImage = require('./ProductImage');
const ProductVariant = require('./ProductVariant');
const Cart = require('./Cart');
const CartItem = require('./CartItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Coupon = require('./Coupon');
const CouponUsage = require('./CouponUsage');
const Review = require('./Review');
const Wishlist = require('./Wishlist');
const PaymentTransaction = require('./PaymentTransaction');
const ShippingMethod = require('./ShippingMethod');
const NewsletterSubscriber = require('./NewsletterSubscriber');
const AdminUser = require('./AdminUser');

// Define associations

// User associations
User.hasMany(Address, { foreignKey: 'user_id', as: 'addresses' });
User.hasMany(Cart, { foreignKey: 'user_id', as: 'carts' });
User.hasMany(Order, { foreignKey: 'user_id', as: 'orders' });
User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews' });
User.hasMany(Wishlist, { foreignKey: 'user_id', as: 'wishlists' });

// Address associations
Address.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Category associations (self-referencing)
Category.hasMany(Category, { foreignKey: 'parent_category_id', as: 'subcategories' });
Category.belongsTo(Category, { foreignKey: 'parent_category_id', as: 'parent' });
Category.hasMany(Product, { foreignKey: 'category_id', as: 'products' });

// Product associations
Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
Product.hasMany(ProductImage, { foreignKey: 'product_id', as: 'images', onDelete: 'CASCADE' });
Product.hasMany(ProductVariant, { foreignKey: 'product_id', as: 'variants', onDelete: 'CASCADE' });
Product.hasMany(CartItem, { foreignKey: 'product_id', as: 'cartItems' });
Product.hasMany(OrderItem, { foreignKey: 'product_id', as: 'orderItems' });
Product.hasMany(Review, { foreignKey: 'product_id', as: 'reviews', onDelete: 'CASCADE' });
Product.hasMany(Wishlist, { foreignKey: 'product_id', as: 'wishlists', onDelete: 'CASCADE' });

// ProductImage associations
ProductImage.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// ProductVariant associations
ProductVariant.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
ProductVariant.hasMany(CartItem, { foreignKey: 'variant_id', as: 'cartItems' });
ProductVariant.hasMany(OrderItem, { foreignKey: 'variant_id', as: 'orderItems' });

// Cart associations
Cart.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Cart.hasMany(CartItem, { foreignKey: 'cart_id', as: 'items', onDelete: 'CASCADE' });

// CartItem associations
CartItem.belongsTo(Cart, { foreignKey: 'cart_id', as: 'cart' });
CartItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
CartItem.belongsTo(ProductVariant, { foreignKey: 'variant_id', as: 'variant' });

// Order associations
Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Order.belongsTo(Address, { foreignKey: 'shipping_address_id', as: 'shippingAddress' });
Order.belongsTo(Address, { foreignKey: 'billing_address_id', as: 'billingAddress' });
Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items', onDelete: 'CASCADE' });
Order.hasMany(PaymentTransaction, { foreignKey: 'order_id', as: 'transactions', onDelete: 'CASCADE' });
Order.hasMany(CouponUsage, { foreignKey: 'order_id', as: 'couponUsages', onDelete: 'CASCADE' });

// OrderItem associations
OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
OrderItem.belongsTo(ProductVariant, { foreignKey: 'variant_id', as: 'variant' });

// Coupon associations
Coupon.hasMany(CouponUsage, { foreignKey: 'coupon_id', as: 'usages', onDelete: 'CASCADE' });

// CouponUsage associations
CouponUsage.belongsTo(Coupon, { foreignKey: 'coupon_id', as: 'coupon' });
CouponUsage.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
CouponUsage.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Review associations
Review.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Review.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Wishlist associations
Wishlist.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Wishlist.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// PaymentTransaction associations
PaymentTransaction.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Export all models and sequelize instance
module.exports = {
    sequelize,
    User,
    Address,
    Category,
    Product,
    ProductImage,
    ProductVariant,
    Cart,
    CartItem,
    Order,
    OrderItem,
    Coupon,
    CouponUsage,
    Review,
    Wishlist,
    PaymentTransaction,
    ShippingMethod,
    NewsletterSubscriber,
    AdminUser
};
