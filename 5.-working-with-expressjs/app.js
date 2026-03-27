import express from "express";
import bodyParser from "body-parser";
import { engine } from "express-handlebars";
import { getView, staticPath, viewsPath } from "./util/const.js";
import adminRoutes, { products } from "./routes/admin.js";
import shopRoutes from "./routes/shop.js";

const app = express();

// Handlebars Engine
// app.engine("hbs", engine({ extended: "hbs", defaultLayout: "main.hbs" }));
// app.set("view engine", "hbs");
// app.set("views", viewsPath);

// Pug Engine
// app.set("view engine", "pug");
// app.set("views", viewsPath);

// EJS Engine
app.set("view engine", "ejs");
app.set("views", viewsPath);

app.use(bodyParser.urlencoded({ extended: false }));
app.use("/static", express.static(staticPath));

app.use("/admin", adminRoutes);
app.use(shopRoutes);

app.use((req, res, next) => {
  res.status(404).render("404", { pageTitle: "Page Not Found" });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
