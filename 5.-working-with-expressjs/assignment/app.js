import express from "express";

const app = express();

app.use("/users", (req, res, next) => {
  console.log("In the second middleware!");
  res.send("<h1>Hello from /users</h1>");
});

app.use("/", (req, res, next) => {
  console.log("In the first middleware!");
  res.send("<h1>Hello from /</h1>");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
