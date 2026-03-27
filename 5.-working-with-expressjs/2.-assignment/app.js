import express from "express";
import { staticPath, getView } from "./utils/const.js";
import routes from "./routes/index.js";

const app = express();

app.use("/static", express.static(staticPath));

// Routes
app.use(routes);

// 404 Page
app.use((req, res, next) => {
  res.status(404).sendFile(getView("404.html"));
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});

// Karla Alafita
