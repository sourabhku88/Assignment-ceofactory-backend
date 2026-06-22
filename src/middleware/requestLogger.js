const logger = require("../config/logger");

const requestLogger = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        logger.info({
            method: req.method,
            url: req.originalUrl,
            query: req.query,
            params: req.params,
            body: req.body,
            statusCode: res.statusCode,
            responseTime: `${Date.now() - start}ms`,
        });
    });

    next();
};

module.exports = requestLogger;