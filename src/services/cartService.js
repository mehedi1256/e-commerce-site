const { Cart, CartItem, Product, ProductVariant } = require('../models');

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
