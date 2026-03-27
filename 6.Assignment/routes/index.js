import express from "express";
import { users } from "../utils/const.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("index", { pageTitle: "Home" });
});

router.get("/users", (req, res) => {
  res.render("users", { pageTitle: "Users", users });
});

router.post("/add-user", (req, res) => {
  users.push(req.body.username);
  res.redirect("/users");
});

export default router;
