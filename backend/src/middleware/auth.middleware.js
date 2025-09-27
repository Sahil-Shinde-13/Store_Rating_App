import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/index.js";
dotenv.config();

export const authenticate = async (req, res, next) =>{
    const authHeader = req.headers.authorization;
    if(!authHeader?.startsWith("bearer")){
        return res.status(401).json({message: "Missing Token"})
    }
    const token = authHeader.split(" ")[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(payload.id);
        if(!user) return  res.status(401).json({ message: "Invalid token" });
        req.user = {id: user.id, role: user.role, name: user.name, email: user.email};
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}


export const authorize = (...allowedRoles) => (req, res, next) =>{
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
}