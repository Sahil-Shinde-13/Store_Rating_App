import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import { Rating, Store, User } from "../models/index.js";

export const dashboardStats = async (req, res) =>{
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();
        res.json({ totalUsers, totalStores, totalRatings });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

export const createUser = async (req, res) =>{
    try {
        const {name, email, password, address, role} = req.body;
        if(!["admin", "user", "owner"].includes(role)) return res.status(400).json({ message: "Invalid role" });
        const exists = await User.findOne({ where: { email } });
        if (exists) return res.status(400).json({ message: "Email exists" });
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed, address, role });
        res.status(201).json({ user: { id: user.id, email: user.email, role: user.role } });
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
}

export const listUsers = async (req,res) =>{
    try {
        const { qName, qEmail, qAddress, qRole, sortBy = "name", order = "ASC", page = 1, limit = 20 } = req.query;
        const where = {};
        if (qName) where.name || {[Op.like]: `%${qName}`};
        if (qEmail) where.email = { [Op.like]: `%${qEmail}%` };
        if (qAddress) where.address = { [Op.like]: `%${qAddress}%` };
        if (qRole) where.role = qRole;

        const users = await User.findAndCountAll({
            where,
            order: [[sortBy, order]],
            limit: +limit,
            offset: (+page - 1) * +limit,
            attributes: ["id", "name", "email", "address", "role"],
        });
        res.json(users);

    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
}

export const getUserDetails = async (req, res) =>{
    try {
        const user = await User.findByPk(req.params.id, {
          attributes: ["id", "name", "email", "address", "role"],
          include: [
            { model: Store, attributes: ["id", "name"], as: "Stores" },
           ],
    });
    if (!user) return res.status(404).json({ message: "Not found" });

    // If owner, compute average rating for their stores
    if (user.role === "owner") {
      const stores = await Store.findAll({ where: { ownerId: user.id } });
      const storeIds = stores.map(s => s.id);
      const avg = await Rating.findAll({
        where: { storeId: storeIds.length ? storeIds : 0 },
        attributes: [[Rating.sequelize.fn("AVG", Rating.sequelize.col("rating")), "avgRating"]],
        raw: true
      });
      return res.json({ user, avgRating: avg[0]?.avgRating || null });
    }

    res.json({ user });
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
}

export const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    // optional ownerId must be a store owner
    if (ownerId) {
      const owner = await User.findByPk(ownerId);
      if (!owner || owner.role !== "owner") return res.status(400).json({ message: "Invalid owner" });
    }
    const store = await Store.create({ name, email, address, ownerId: ownerId || null });
    res.status(201).json({ store });
  } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
};

export const listStores = async (req, res) => {
  try {
    const { qName, qEmail, qAddress, sortBy = "name", order = "ASC", page = 1, limit = 20 } = req.query;
    const where = {};
    if (qName) where.name = { [Op.like]: `%${qName}%` };
    if (qEmail) where.email = { [Op.like]: `%${qEmail}%` };
    if (qAddress) where.address = { [Op.like]: `%${qAddress}%` };

    const stores = await Store.findAndCountAll({
      where,
      order: [[sortBy, order]],
      limit: +limit,
      offset: (+page - 1) * +limit,
      include: [
        {
          model: Rating,
          attributes: []
        }
      ],
      attributes: {
        include: [
          // avg rating
          [Rating.sequelize.fn("IFNULL", Rating.sequelize.fn("ROUND", Rating.sequelize.fn("AVG", Rating.sequelize.col("Ratings.rating")), 2), 0), "avgRating"]
        ]
      },
      group: ["Store.id"]
    });
    res.json(stores);
  } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
};