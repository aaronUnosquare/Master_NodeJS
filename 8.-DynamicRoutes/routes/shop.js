import express from "express";
import ShopController from "../controllers/shop.js";

const router = express.Router();

router.get("/", ShopController.index);

// Products Routes
router.get("/products", ShopController.getProducts);
router.get("/products/:productId", ShopController.getProduct);

// Cart Routes
router.get("/cart", ShopController.getCart);
router.post("/cart", ShopController.postCart);
router.post("/cart-delete-item", ShopController.postCartDeleteProduct);

// Checkout Routes
router.get("/checkout", ShopController.getCheckout);

// Orders Routes
router.get("/orders", ShopController.getOrders);

export default router;
