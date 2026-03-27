import express from "express";
import { getView } from "../utils/const.js";

const router = express.Router();

router.get("/", (req, res, next) => {
  res.sendFile(getView("index.html"));
});

router.get("/users", (req, res, next) => {
  res.sendFile(getView("users.html"));
});

export default router;
