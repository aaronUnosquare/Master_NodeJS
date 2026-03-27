import express from "express";

const router = express.Router();

export const products = [];

router.get("/add-product", (req, res, next) => {
  res.render("add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
    formCSS: true,
    productCSS: true,
    activeAddProduct: true,
  });
});

router.post("/add-product", (req, res, next) => {
  const url = req.url;
  const method = req.method;

  console.log(`Request URL: ${url} & Request Method: ${method}`);
  console.log(req.body);

  products.push({ title: req.body.title });

  return res.redirect("/");
});

export default router;
