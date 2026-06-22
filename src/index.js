require("dotenv").config();

const app = require("./app");
const { DBconnection } = require("./config/db");
const logger = require("./config/logger");

DBconnection();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});