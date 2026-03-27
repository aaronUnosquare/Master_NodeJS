import fs from "fs";
import { dataPath } from "../utils/const.js";
import Cart from "./Cart.js";

const getProductsFromFile = (cb) => {
  fs.readFile(dataPath, "utf8", (err, fileContent) => {
    if (err) {
      cb([]);
    }

    cb(JSON.parse(fileContent) || []);
  });
};

class Product {
  constructor(id = null, title, imageUrl, description, price) {
    this.id = id;
    this.title = title;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  save() {
    console.log("dataPath", dataPath);

    getProductsFromFile((products) => {
      if (this.id) {
        const existingProductIndex = products.findIndex(
          (prod) => prod.id === this.id
        );
        const updatedProducts = [...products];
        updatedProducts[existingProductIndex] = this;

        fs.writeFile(dataPath, JSON.stringify(updatedProducts), (err) => {
          if (err) {
            throw new Error("Error writing to data file!");
          }
        });
      } else {
        this.id = Math.random().toString();
        products.push(this);

        fs.writeFile(dataPath, JSON.stringify(products), (err) => {
          if (err) {
            throw new Error("Error writing to data file!");
          }
        });
      }
    });
  }

  static fetchAll(cb) {
    getProductsFromFile(cb);
  }

  static findById(id, cb) {
    getProductsFromFile((products) => {
      const product = products.find((p) => p.id === id);

      if (!product) {
        return cb(null);
      }

      cb(product);
    });
  }

  static deleteById(id, cb) {
    getProductsFromFile((products) => {
      const productIndex = products.findIndex((p) => p.id === id);

      if (productIndex === -1) {
        return cb(new Error("Product not found"));
      }

      products.splice(productIndex, 1);

      fs.writeFile(dataPath, JSON.stringify(products), (err) => {
        if (err) {
          return cb(err);
        }

        Cart.deleteProduct(id);

        cb(null);
      });
    });
  }
}

export default Product;
