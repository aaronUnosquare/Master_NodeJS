import Product from "../models/Product.js";

const AdminController = {
  getAddProduct: (req, res) => {
    res.render("admin/add-product", {
      pageTitle: "Add Product",
      path: "/admin/add-product",
      formCSS: true,
      productCSS: true,
      activeAddProduct: true,
    });
  },
  postAddProduct: (req, res) => {
    const url = req.url;
    const method = req.method;
    const { title, imageUrl, description, price } = req.body;

    console.log(`Request URL: ${url} & Request Method: ${method}`);
    console.log(req.body);

    const product = new Product(title, imageUrl, description, price);
    product.save();

    return res.redirect("/");
  },
  getProducts: (req, res) => {
    Product.fetchAll((products) => {
      const hasProducts = products.length > 0;

      res.render("admin/products", {
        pageTitle: "Admin | All Products",
        products: products,
        path: "/admin/products",
      });
    });
  },
};

export default AdminController;
