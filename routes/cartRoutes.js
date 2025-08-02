import express from "express";
const router = express.Router();

import {
  addToCart,
  getCartItems,
  deleteCartItem,
} from "../controllers/cartController.js";

router.post("/", addToCart);
router.get("/", getCartItems);
router.delete("/:id", deleteCartItem);

export default router;
