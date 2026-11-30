const mongoose = require('mongoose');
const Loc = mongoose.model('Location');
const User = mongoose.model('User');

const getAuthor = async (req, res, callback) => {
  if (req.auth && req.auth.email) {
    try {
      const user = await User.findOne({ email: req.auth.email }).exec();
      if (!user) {
        return res.status(404).json({ "message": "User not found" });
      }
      return callback(req, res, user.name);
    } catch (err) {
      console.log(err);
      return res.status(404).json(err);
    }
  } else {
    return res.status(404).json({ "message": "User not found" });
  }
};

const doSetAverageRating = async (location) => {
  if (location.reviews && location.reviews.length > 0) {
    const count = location.reviews.length;
    const total = location.reviews.reduce((acc, { rating }) => {
      return acc + rating;
    }, 0);
    location.rating = parseInt(total / count, 10);
    try {
      await location.save();
      console.log(`Average rating updated to ${location.rating}`);
    } catch (err) {
      console.log(err);
    }
  }
};

const updateAverageRating = async (locationid) => {
  try {
    const location = await Loc.findById(locationid).select('rating reviews').exec();
    if (location) {
      await doSetAverageRating(location);
    }
  } catch (err) {
    console.log(err);
  }
};

const doAddReview = async (req, res, location, author) => {
  if (!location) {
    return res.status(404).json({ "message": "Location not found" });
  }
  const { rating, reviewText } = req.body;
  location.reviews.push({
    author,
    rating,
    reviewText
  });
  try {
    await location.save();
    await updateAverageRating(location._id);
    const thisReview = location.reviews[location.reviews.length - 1];
    return res.status(201).json(thisReview);
  } catch (err) {
    return res.status(400).json(err);
  }
};

const reviewsCreate = (req, res) => {
  getAuthor(req, res, async (req, res, userName) => {
    const locationid = req.params.locationid;
    if (!locationid) {
      return res.status(404).json({ "message": "Location not found, locationid required" });
    }
    try {
      const location = await Loc.findById(locationid).select('reviews').exec();
      await doAddReview(req, res, location, userName);
    } catch (err) {
      return res.status(400).json(err);
    }
  });
};

const reviewsReadOne = (req, res) => {
  res.status(200).json({ "message": "read one" });
};

const reviewsUpdateOne = (req, res) => {
  res.status(200).json({ "message": "updated" });
};

const reviewsDeleteOne = (req, res) => {
  res.status(204).json({ "message": "deleted" });
};

module.exports = {
  reviewsCreate,
  reviewsReadOne,
  reviewsUpdateOne,
  reviewsDeleteOne
};