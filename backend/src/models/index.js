import { database } from "../config/database.js";
import { DataTypes } from "sequelize";

export const User = database.define("User", {
    id: {type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING(60), allowNull: false},
    email: {type: DataTypes.STRING(120), allowNull: false, unique: true},
    password: {type: DataTypes.STRING(255), allowNull: false},
    address: {type: DataTypes.STRING(400), allowNull: true},
    role: {type: DataTypes.ENUM("admin","user","owner"), defaultValue: "user"},
})

export const Store = database.define("Store", {
    id: {type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true},
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: true },
    address: { type: DataTypes.STRING(400), allowNull: true },
    ownerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
});

export const Rating = database.define("Rating", {
    id: {type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    rating: {type: DataTypes.INTEGER.UNSIGNED, allowNull: false},
})



User.hasMany(Rating, {foreignKey: "userId", onDelete: "CASCADE"});
Rating.belongsTo(User, {foreignKey: "userId"});

Store.hasMany(Rating, { foreignKey: "storeId", onDelete: "CASCADE" });
Rating.belongsTo(Store, { foreignKey: "storeId" });

User.hasMany(Store, { foreignKey: "ownerId" });
Store.belongsTo(User, { foreignKey: "ownerId" });