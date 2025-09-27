import express from "express";
import { validationResult } from "express-validator";
import { loginValidation, registerValidation } from "../utils/validator.js";
import { login, register } from "../controllers/auth.controller.js";

const router = express.Router();

const validate = (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
};

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

export default router;
