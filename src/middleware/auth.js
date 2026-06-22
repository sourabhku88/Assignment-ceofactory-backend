const { verifyToken } = require("../helper/genrateToken");
const User = require("../models/user.model");

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            const error = new Error("Access denied. No token provided.");
            error.statusCode = 401;
            return next(error);
        }

        const token = authHeader.split(" ")[1];
        const decoded = verifyToken(token);

        const user = await User.findById(decoded.id);
        if (!user) {
            const error = new Error("User no longer exists.");
            error.statusCode = 401;
            return next(error);
        }

        req.user = user;
        next();
    } catch (error) {
        error.statusCode = 401;
        next(error);
    }
};

module.exports = authenticate;
