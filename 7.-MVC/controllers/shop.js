import Product from "../models/Product.js";

const ShopController = {
  index: (req, res) => {
    Product.fetchAll((products) => {
      const hasProducts = products.length > 0;

      res.render("shop/index", {
        pageTitle: "Shop",
        products: products,
        path: "/",
        hasProducts,
        activeShop: true,
        productCSS: true,
      });
    });
  },
  getProducts: (req, res) => {
    Product.fetchAll((products) => {
      const hasProducts = products.length > 0;

      res.render("shop/product-list", {
        pageTitle: "Shop | All Products",
        products: products,
        path: "/products",
      });
    });
  },
  getCart: (req, res) => {
    res.render("shop/cart", {
      pageTitle: "Your Cart",
      path: "/cart",
    });
  },
  getCheckout: (req, res) => {
    res.render("shop/checkout", {
      pageTitle: "Shop | Checkout",
      path: "/checkout",
    });
  },
  getOrders: (req, res) => {
    res.render("shop/orders", {
      pageTitle: "Your Orders",
      path: "/orders",
    });
  },
};

export default ShopController;
