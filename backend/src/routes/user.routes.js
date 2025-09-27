import express from "express";
import { validationResult, body } from "express-validator";
import { authenticate } from "../middleware/auth.middleware.js";
import { getProfile, updatePassword } from "../controllers/user.controller.js";


const router = express.Router();

const passwordValidation = [
  body("oldPassword").exists(),
  body("newPassword")
    .isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/)
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password rules: 8-16 chars, 1 uppercase, 1 special")
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.get("/me", authenticate, getProfile);
router.post("/update-password", authenticate, passwordValidation, validate, updatePassword)

export default router;
