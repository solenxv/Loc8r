const mongoose = require('mongoose');
const Loc = mongoose.model('Location');

const locationsListByDistance = async (req, res) => {
  const lng = parseFloat(req.query.lng);
  const lat = parseFloat(req.query.lat);
  const maxDistance = parseFloat(req.query.maxDistance) || 20000;

  if (!lng && lng !== 0 || !lat && lat !== 0) {
    return res
      .status(404)
      .json({ "message": "lng and lat query parameters are required" });
  }

  try {
    const results = await Loc.aggregate([
      {
        $geoNear: {
          near: {
            type: "Point",
            coordinates: [lng, lat]
          },
          distanceField: "distance",
          maxDistance: maxDistance,
          spherical: true
        }
      }
    ]);

    const locations = results.map(result => {
      return {
        _id: result._id,
        name: result.name,
        address: result.address,
        rating: result.rating,
        facilities: result.facilities,
        distance: result.distance
      };
    });

    return res
      .status(200)
      .json(locations);
  } catch (err) {
    return res
      .status(404)
      .json(err);
  }
};

const locationsCreate = (req, res) => {
  res.status(200).json({ "status": "success" });
};

const locationsReadOne = async (req, res) => {
  try {
    const location = await Loc.findById(req.params.locationid).exec();
    if (!location) {
      return res.status(404).json({ "message": "locationid not found" });
    }
    return res.status(200).json(location);
  } catch (err) {
    return res.status(404).json(err);
  }
};

const locationsUpdateOne = (req, res) => {
  res.status(200).json({ "status": "success" });
};

const locationsDeleteOne = (req, res) => {
  res.status(200).json({ "status": "success" });
};

module.exports = {
  locationsListByDistance,
  locationsCreate,
  locationsReadOne,
  locationsUpdateOne,
  locationsDeleteOne
};