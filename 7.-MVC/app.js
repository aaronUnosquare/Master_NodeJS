import express from "express";
import bodyParser from "body-parser";
import { staticPath, viewsPath } from "./utils/const.js";
import ErrorController from "./controllers/error.js";
import adminRoutes from "./routes/admin.js";
import shopRoutes from "./routes/shop.js";

const app = express();

// Pug Engine
app.set("view engine", "pug");
app.set("views", viewsPath);

app.use(bodyParser.urlencoded({ extended: false }));
app.use("/static", express.static(staticPath));

app.use("/admin", adminRoutes);
app.use(shopRoutes);

app.use(ErrorController.get404);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
