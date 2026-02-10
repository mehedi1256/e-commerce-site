const { Category } = require('../../models');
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
