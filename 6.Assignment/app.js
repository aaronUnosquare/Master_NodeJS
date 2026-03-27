import express from "express";
import bodyParser from "body-parser";
import Router from "./routes/index.js";
import { staticPath, viewsPath } from "./utils/const.js";

const app = express();

// Set up body parser
app.use(bodyParser.urlencoded({ extended: false }));

// Set up public folder
app.use("/static", express.static(staticPath));

// Set up the view engine
app.set("view engine", "pug");
app.set("views", viewsPath);

// Set up routes
app.use(Router);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
