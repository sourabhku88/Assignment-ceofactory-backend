const pino = require("pino");

const transport =
    process.env.NODE_ENV === "production"
        ? undefined
        : pino.transport({
            target: "pino-pretty",
            options: {
                colorize: true,
                translateTime: "SYS:standard",
            },
        });

const logger = pino(
    {
        level: process.env.LOG_LEVEL || "info",
    },
    transport
);

module.exports = logger;