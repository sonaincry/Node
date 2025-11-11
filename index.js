const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product");
const app = express();
const productRoute = require("./routes/product.route.js");

app.use(express.json());

app.use(express.urlencoded({ extended: false }));

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  console.log("nhu");
});

mongoose
  .connect(
    "mongodb+srv://sa:Baoson2910@nodeapi.v6th8tx.mongodb.net/NodeCRUD?appName=NodeAPI"
  )
  .then(() => {
    console.log("Connected");
    app.listen(3000, () => {
      console.log("server run");
    });
  })
  .catch(() => {
    console.log("Fai");
  });
