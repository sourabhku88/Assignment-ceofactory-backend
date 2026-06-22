const mongoose = require('mongoose');
const logger = require('./logger');

exports.DBconnection = async () => {
    try {
        await mongoose.connect(process.env.DB_URL || 'mongodb://localhost:27017');
        logger.info(`DB connected!`);
    } catch (error) {
        logger.error(`DB not connected!`);
        logger.error(error);
    }
}