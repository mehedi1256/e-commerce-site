/**
 * Calculate discount amount based on coupon
 * @param {object} coupon - Coupon object
 * @param {number} subtotal - Order subtotal
 * @returns {number} - Discount amount
 */
const calculateDiscount = (coupon, subtotal) => {
    let discount = 0;

    if (coupon.discount_type === 'percentage') {
        discount = (subtotal * coupon.discount_value) / 100;

        // Apply max discount limit if set
        if (coupon.max_discount_amount && discount > coupon.max_discount_amount) {
            discount = coupon.max_discount_amount;
        }
    } else if (coupon.discount_type === 'fixed_amount') {
        discount = coupon.discount_value;
    }

    // Discount cannot exceed subtotal
    return Math.min(discount, subtotal);
};

/**
 * Calculate order totals
 * @param {number} subtotal - Order subtotal
 * @param {number} shippingAmount - Shipping cost
 * @param {number} discountAmount - Discount amount
 * @param {number} taxRate - Tax rate (e.g., 0.1 for 10%)
 * @returns {object} - Order totals
 */
const calculateOrderTotals = (subtotal, shippingAmount = 0, discountAmount = 0, taxRate = 0) => {
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * taxRate;
    const total = subtotal + shippingAmount + taxAmount - discountAmount;

    return {
        subtotal: parseFloat(subtotal.toFixed(2)),
        shippingAmount: parseFloat(shippingAmount.toFixed(2)),
        discountAmount: parseFloat(discountAmount.toFixed(2)),
        taxAmount: parseFloat(taxAmount.toFixed(2)),
        total: parseFloat(total.toFixed(2))
    };
};

/**
 * Format price for display
 * @param {number} price - Price value
 * @param {string} currency - Currency code
 * @returns {string} - Formatted price
 */
const formatPrice = (price, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(price);
};

module.exports = {
    calculateDiscount,
    calculateOrderTotals,
    formatPrice
};
