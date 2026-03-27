import path from "path";

export const __dirname = path.resolve();

export const staticPath = path.join(__dirname, "public");

export const viewsPath = path.join(__dirname, "views");

export const getView = (viewName) => {
  return path.join(__dirname, "views", viewName);
};
