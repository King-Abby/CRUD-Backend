const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/connectdb");
const Product = require("./models/product");
const productRoute = require("./routes/product.route");
const authRoute = require("./routes/auth.route");
const userRoute = require("./routes/user.route");

dotenv.config();

const app = express();

// connect to database
connectDB();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// routes
app.use("/api/v1/products", productRoute);
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/users", userRoute);

const port = 5000;
const server = app.listen(port, console.log(`Server running on port ${port}`));
