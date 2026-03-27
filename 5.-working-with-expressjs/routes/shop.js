import express from "express";
import { products } from "./admin.js";

const router = express.Router();

router.get("/", (req, res, next) => {
  // res.sendFile(getView("shop.html"));
  const hasProducts = products.length > 0;

  res.render("shop", {
    pageTitle: "Shop",
    products: products,
    path: "/",
    hasProducts,
    activeShop: true,
    productCSS: true,
  });
});

export default router;
