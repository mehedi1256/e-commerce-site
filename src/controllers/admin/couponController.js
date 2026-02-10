const { Coupon } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const coupons = await Coupon.findAll({
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/coupons/list', {
      title: 'Coupons',
      coupons
    });
  } catch (error) {
    next(error);
  }
};

exports.createForm = (req, res) => {
  res.render('admin/pages/coupons/create', {
    title: 'Create Coupon'
  });
};

exports.create = async (req, res, next) => {
  try {
    await Coupon.create(req.body);

    req.flash('success', 'Coupon created successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};

exports.editForm = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);

    if (!coupon) {
      req.flash('error', 'Coupon not found');
      return res.redirect('/admin/coupons');
    }

    res.render('admin/pages/coupons/edit', {
      title: 'Edit Coupon',
      coupon
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    await coupon.update(req.body);

    req.flash('success', 'Coupon updated successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByPk(req.params.id);
    await coupon.destroy();

    req.flash('success', 'Coupon deleted successfully');
    res.redirect('/admin/coupons');
  } catch (error) {
    next(error);
  }
};
