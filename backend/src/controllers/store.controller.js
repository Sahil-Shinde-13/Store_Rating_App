import { Op } from "sequelize";
import { Store, Rating, User } from "../models/index.js";

export const listAllStores = async (req, res) => {
  try {
    const { qName, qAddress, sortBy = "name", order = "ASC", page = 1, limit = 20 } = req.query;
    const where = {};
    if (qName) where.name = { [Op.like]: `%${qName}%` };
    if (qAddress) where.address = { [Op.like]: `%${qAddress}%` };

    // include avg rating and user's submitted rating (if logged in)
    const stores = await Store.findAll({
      where,
      attributes: {
        include: [
          [Rating.sequelize.fn("ROUND", Rating.sequelize.fn("AVG", Rating.sequelize.col("Ratings.rating")), 2), "avgRating"]
        ]
      },
      include: [
        { model: Rating, attributes: [] } // aggregated
      ],
      group: ["Store.id"],
      order: [[sortBy, order]],
      limit: +limit,
      offset: (+page - 1) * +limit
    });

    // get user's submitted ratings to attach
    const userId = req.user?.id;
    let userRatings = {};
    if (userId) {
      const ratings = await Rating.findAll({ where: { userId } });
      userRatings = ratings.reduce((acc, r) => { acc[r.storeId] = r.rating; return acc; }, {});
    }

    // format
    const payload = stores.map(s => ({
      id: s.id,
      name: s.name,
      email: s.email,
      address: s.address,
      avgRating: s.dataValues.avgRating || 0,
      userRating: userRatings[s.id] ?? null
    }));

    res.json({ data: payload });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const getStoreDetails = async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id, {
      include: [
        { model: Rating, include: [{ model: User, attributes: ["id", "name", "email"] }] }
      ]
    });
    if (!store) return res.status(404).json({ message: "Not found" });

    // compute avg
    const ratings = store.Ratings || [];
    const avg = ratings.length ? (ratings.reduce((s, r) => s + r.rating, 0) / ratings.length).toFixed(2) : 0;
    res.json({ store: { id: store.id, name: store.name, address: store.address, avgRating: +avg, ratings } });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const ownerStoreUsers = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const storeId = +req.params.id;
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: "Store not found" });
    if (store.ownerId !== ownerId) return res.status(403).json({ message: "Forbidden" });

    const ratings = await Rating.findAll({
      where: { storeId },
      include: [{ model: User, attributes: ["id", "name", "email", "address"] }]
    });
    res.json({ raters: ratings.map(r => ({ user: r.User, rating: r.rating })) });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const ownerStoreStats = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const storeId = +req.params.id;
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: "Store not found" });
    if (store.ownerId !== ownerId) return res.status(403).json({ message: "Forbidden" });

    const ratings = await Rating.findAll({ where: { storeId } });
    const avg = ratings.length ? (ratings.reduce((s, r) => s + r.rating, 0) / ratings.length).toFixed(2) : 0;
    res.json({ averageRating: +avg, totalRatings: ratings.length });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};
