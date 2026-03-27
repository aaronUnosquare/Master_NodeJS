import fs from "fs";
import { dataPath } from "../utils/const.js";

const getProductsFromFile = (cb) => {
  fs.readFile(dataPath, "utf8", (err, fileContent) => {
    if (err) {
      cb([]);
    }

    cb(JSON.parse(fileContent) || []);
  });
};

class Product {
  constructor(title, imageUrl, description, price) {
    this.title = title;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  save() {
    console.log("dataPath", dataPath);

    getProductsFromFile((products) => {
      products.push(this);

      fs.writeFile(dataPath, JSON.stringify(products), (err) => {
        if (err) {
          throw new Error("Error writing to data file!");
        }
      });
    });
  }

  static fetchAll(cb) {
    getProductsFromFile(cb);
  }
}

export default Product;
