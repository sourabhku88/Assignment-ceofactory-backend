const mongoose = require('mongoose');

exports.DBconnection = async () => {
    try {
        await mongoose.connect(process.env.DB_URL || 'mongodb://localhost:27017');
        console.log('DB connected!');
    } catch (error) {
        console.log(`DB not connected!`);
        console.log(error);
    }
}