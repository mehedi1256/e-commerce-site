const { Order, OrderItem, User, Address } = require('../models');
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
