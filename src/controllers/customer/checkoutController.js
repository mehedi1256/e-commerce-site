const orderService = require('../../services/orderService');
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

    res.redirect(`/order-confirmation/${order.order_number}`);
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
