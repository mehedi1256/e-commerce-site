const { Review, Product, User } = require('../../models');

exports.list = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'user' }
      ],
      order: [['created_at', 'DESC']]
    });

    res.render('admin/pages/reviews/list', {
      title: 'Reviews',
      reviews
    });
  } catch (error) {
    next(error);
  }
};

exports.approve = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.update({ is_approved: true });

    req.flash('success', 'Review approved');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};

exports.reject = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.update({ is_approved: false });

    req.flash('success', 'Review rejected');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.id);
    await review.destroy();

    req.flash('success', 'Review deleted');
    res.redirect('/admin/reviews');
  } catch (error) {
    next(error);
  }
};
