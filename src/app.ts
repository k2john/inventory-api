import express from "express";
import itemsRoutes from "./routes/items.routes";
import { logger } from "./middleware/logger";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/items", itemsRoutes);

/* ================================
   404 HANDLER (REQUIRED)
================================ */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

export default app;

