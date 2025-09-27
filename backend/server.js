import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { database } from "./src/config/database.js";
import authRoutes from "./src/routes/auth.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import storeRoutes from "./src/routes/store.routes.js";
import ratingRoutes from "./src/routes/rating.routes.js";
import userRoutes from "./src/routes/user.routes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await database.authenticate();
    console.log("DB connected");
    // Sync all models
    await database.sync({ alter: true });
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (err) {
    console.error("Unable to connect to DB", err);
  }
})();
