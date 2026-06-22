const express = require("express");
const cors = require("cors");
const routes = require("./router");
const requestLogger = require("./middleware/requestLogger");
const { errorHandler } = require("./middleware/error");
const helmet = require("helmet");


const app = express();

app.use(express.json());
app.use(helmet());
app.use(
    cors({
        origin: process.env.ALLOWED_ORIGINS.split(","),
        credentials: true,
    })
);

app.use(requestLogger);

app.use("/api", routes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

app.use(errorHandler);

module.exports = app;