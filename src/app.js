const express = require("express");
const transformRoute = require("./routes/transform.route");

const app = express();
app.use(express.json());

// Register routes
app.use("/api", transformRoute);

module.exports = app;
