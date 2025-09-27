import { Rating } from "../models/index.js";

export const submitOrUpdateRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const { storeId, rating } = req.body;

    // check if already exists
    let r = await Rating.findOne({ where: { userId, storeId } });
    if (r) {
      r.rating = rating;
      await r.save();
      return res.json({ message: "Rating updated", rating: r });
    }
    r = await Rating.create({ userId, storeId, rating });
    res.status(201).json({ message: "Rating submitted", rating: r });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const getMyRatings = async (req, res) => {
  try {
    const userId = req.user.id;
    const ratings = await Rating.findAll({ where: { userId } });
    res.json({ ratings });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};
