import express from "express";
import ShopController from "../controllers/shop.js";

const router = express.Router();

router.get("/", ShopController.index);

// Products Routes
router.get("/products", ShopController.getProducts);
// router.get("/products/:id", ShopController.detail);

// Cart Routes
router.get("/cart", ShopController.getCart);

// Checkout Routes
router.get("/checkout", ShopController.getCheckout);

// Orders Routes
router.get("/orders", ShopController.getOrders);

export default router;
