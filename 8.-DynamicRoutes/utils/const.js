import path from "path";

export const __dirname = path.resolve();

export const staticPath = path.join(__dirname, "public");

export const viewsPath = path.join(__dirname, "views");

export const dataPath = path.join(__dirname, "data", "products.json");

export const cartPath = path.join(__dirname, "data", "cart.json");
