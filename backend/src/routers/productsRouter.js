import express from "express";
import {
  create,
  getAll,
  getById,
  update,
  remove,
  searchProducts
} from "../controllers/productController.js";

import { protect, authorize } from "../middleware/userMiddleware.js";

const productRouter = express.Router();

// PUBLIC (ai cũng xem được)
productRouter.get("/search",searchProducts);
productRouter.get("/", getAll);
productRouter.get("/:id", getById);

// ADMIN ONLY
productRouter.post("/",protect,authorize("admin"),create);
productRouter.put("/:id", protect, authorize("admin"), update);
productRouter.delete("/:id", protect, authorize("admin"), remove);

export default productRouter;