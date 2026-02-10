const { Product, ProductImage, ProductVariant, Category } = require('../models');
const { Op } = require('sequelize');

class ProductService {
  async getAllProducts(options = {}) {
    const { page = 1, limit = 12, category, search, minPrice, maxPrice, isActive = true } = options;
    const offset = (page - 1) * limit;

    const where = { is_active: isActive };
    
    if (category) where.category_id = category;
    if (search) where.name = { [Op.like]: `%${search}%` };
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
