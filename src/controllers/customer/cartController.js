const cartService = require('../../services/cartService');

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
