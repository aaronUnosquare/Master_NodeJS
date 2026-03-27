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

    const product = new Product(null, title, imageUrl, description, price);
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
  getEditProduct: (req, res) => {
    const { productId } = req.params;
    const { edit } = req.query;

    console.log(`Product ID: ${productId}`);
    console.log(`Editing: ${edit}`);

    if (!edit) {
      return res.redirect("/admin/products");
    }

    Product.findById(productId, (product) => {
      if (!product) {
        return res.redirect("/admin/products");
      }

      res.render("admin/edit-product", {
        pageTitle: "Edit Product",
        path: "/admin/edit-product",
        editing: !!edit,
        product: product,
      });
    });
  },
  postEditProduct: (req, res) => {
    const { productId, title, imageUrl, description, price } = req.body;

    const updatedProduct = new Product(
      productId,
      title,
      imageUrl,
      description,
      price
    );
    updatedProduct.save();

    return res.redirect("/admin/products");
  },
  postDeleteProduct: (req, res) => {
    const { productId } = req.body;

    Product.deleteById(productId, (err) => {
      if (err) {
        return res.redirect("/admin/products");
      }

      res.redirect("/admin/products");
    });
  },
};

export default AdminController;
