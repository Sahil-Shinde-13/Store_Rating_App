import express from "express";
import { validationResult } from "express-validator";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { createStore, createUser, dashboardStats, getUserDetails, listStores, listUsers } from "../controllers/admin.controller.js";
import { createStoreValidation, registerValidation } from "../utils/validator.js";


const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.use(authenticate, authorize("admin"));
router.get("/dashboard", dashboardStats);

// create user (admin can create admin/owner/user)
router.post("/users", registerValidation, validate, createUser);

// list users with optional filters
router.get("/users", listUsers);

// get user details by id
router.get("/users/:id", getUserDetails);

// create store
router.post("/stores", createStoreValidation, validate, createStore);

// list stores with filters
router.get("/stores", listStores);

export default router;