import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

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
      res.render("shop/product-list", {
        pageTitle: "Shop | All Products",
        products: products,
        path: "/products",
      });
    });
  },
  getProduct: (req, res, next) => {
    const { productId } = req.params;
    console.log(`Product ID: ${productId}`);

    Product.findById(productId, (product) => {
      res.render("shop/product-detail", {
        pageTitle: product?.title || "Shop | Product Not Found",
        product: product,
        path: `/products`,
      });
    });
  },
  getCart: (req, res) => {
    Cart.getCart((cart) => {
      Product.fetchAll((products) => {
        const cartProducts = products
          .map((p) => {
            const cartProduct = cart.products.find((cp) => cp.id === p.id);

            if (cartProduct) {
              return {
                ...p,
                qty: cartProduct ? cartProduct.qty : 0,
              };
            }
          })
          .filter((p) => Boolean(p));

        console.log("Cart Products:", cartProducts);

        res.render("shop/cart", {
          pageTitle: "Your Cart",
          path: "/cart",
          cartProducts: cartProducts,
        });
      });
    });
  },
  postCart: (req, res) => {
    const { productId } = req.body;
    console.log(`Adding product to cart: ${productId}`);

    Product.findById(productId, (product) => {
      if (!product) {
        return res.redirect("/");
      }

      Cart.addProduct(productId, product.price);
      res.redirect("/cart");
    });
  },
  postCartDeleteProduct: (req, res) => {
    const { productId } = req.body;
    console.log(`Removing product from cart: ${productId}`);

    Cart.deleteProduct(productId);
    res.redirect("/cart");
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
