import express from "express";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { getStoreDetails, listAllStores, ownerStoreStats, ownerStoreUsers } from "../controllers/store.controller.js";

const router = express.Router();

router.get("/", authenticate, listAllStores); // Available for all users and admin
router.get("/:id", authenticate, getStoreDetails);

//Owner routes
router.get("/:id/raters", authenticate, authorize("owner"), ownerStoreUsers);
router.get("/:id/stats", authenticate, authorize("owner"), ownerStoreStats);

export default router;