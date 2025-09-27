import { body } from "express-validator";

export const registerValidation = [
  body("name")
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be 20-60 characters"),
  body("email").isEmail().withMessage("Invalid email"),
  body("address").optional().isLength({ max: 400 }).withMessage("Address max 400 chars"),
  body("password")
    .isLength({ min: 8, max: 16 })
    .withMessage("Password 8-16 chars")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must contain at least one special character"),
];

export const loginValidation = [
  body("email").isEmail().withMessage("Invalid email"),
  body("password").exists().withMessage("Password required"),
];

export const createStoreValidation = [
  body("name").isLength({ min: 3 }).withMessage("Store name required"),
  body("address").optional().isLength({ max: 400 }),
];