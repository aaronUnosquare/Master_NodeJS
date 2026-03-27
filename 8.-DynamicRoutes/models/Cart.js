import fs from "fs";
import { cartPath } from "../utils/const.js";

class Cart {
  static addProduct(id, productPrice) {
    fs.readFile(cartPath, "utf8", (err, fileContent) => {
      let cart = { products: [], totalPrice: 0 };

      if (err) {
        throw new Error("Error reading cart file!");
      }

      if (fileContent) {
        cart = JSON.parse(fileContent);
      }

      const existingIndex = cart.products.findIndex((p) => p.id === id);
      const existingProduct = cart.products[existingIndex];
      let updatedProduct;

      if (existingProduct) {
        updatedProduct = { ...existingProduct };
        updatedProduct.qty = updatedProduct.qty + 1;
        cart.products = [...cart.products];
        cart.products[existingIndex] = updatedProduct;
      } else {
        updatedProduct = { id, qty: 1 };
        cart.products = [...cart.products, updatedProduct];
      }

      cart.totalPrice = cart.totalPrice + +productPrice;

      fs.writeFile(cartPath, JSON.stringify(cart), (err) => {
        if (err) {
          throw new Error("Error writing cart file!");
        }

        console.log("Cart updated successfully!");
      });
    });
  }

  static deleteProduct(id) {
    fs.readFile(cartPath, "utf8", (err, fileContent) => {
      if (err) {
        throw new Error("Error reading cart file!");
      }

      const cart = JSON.parse(fileContent);
      const productIndex = cart.products.findIndex((p) => p.id === id);

      if (productIndex === -1) {
        return;
      }

      const product = cart.products[productIndex];
      cart.products.splice(productIndex, 1);
      cart.totalPrice -= product.price * product.qty;

      fs.writeFile(cartPath, JSON.stringify(cart), (err) => {
        if (err) {
          throw new Error("Error writing cart file!");
        }

        console.log("Cart updated successfully!");
      });
    });
  }

  static getCart(cb) {
    fs.readFile(cartPath, "utf8", (err, fileContent) => {
      if (err) {
        cb([]);
      }

      const cart = JSON.parse(fileContent);
      cb(cart);
    });
  }
}

export default Cart;
