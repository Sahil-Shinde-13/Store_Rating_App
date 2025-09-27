import bcrypt, { hash } from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/index.js";

export const register = async(req, res) =>{
    try {
        const {name, email, password, address} = req.body;
        const existing = await User.findOne({where: {email}});
        if(existing) return res.status(400).json({ message: "Email already used" });

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({name, email, password: hashed, address, role: "user"});
        return res.status(201).json({ message: "Registered", user: { id: user.id, email: user.email } });
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"})
    }
};

export const login = async(req, res) =>{
    try {
        const {email, password} = req.body;
        const user = await User.findOne({where: {email}});
        if (!user) return res.status(400).json({ message: "Invalid credentials" });
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: "Invalid credentials" });
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
        res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
}