require("dotenv").config();
const express = require("express");
const routes = require('./router');
const { errorHandler } = require("./middleware/error");
const { DBconnection } = require('./config/db');
const cors = require("cors")
DBconnection()



const app = express();
app.use(express.json());
app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true
    })
);


app.use("/api", routes);
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});
app.use(errorHandler);

app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running on port " + process.env.PORT);
});