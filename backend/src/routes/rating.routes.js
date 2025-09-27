import express from "express";
import { body } from "express-validator";
import { authenticate } from "../middleware/auth.middleware.js";
import { getMyRatings, submitOrUpdateRating } from "../controllers/rating.controller.js";
import { validationResult } from "express-validator";

const router = express.Router();

const ratingValidation = [
  body("storeId").isInt().withMessage("storeId required"),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be 1 to 5")
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post("/", authenticate, ratingValidation, validate, submitOrUpdateRating);
router.post("/me", authenticate, getMyRatings);

export default router;
