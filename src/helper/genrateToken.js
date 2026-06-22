const jwt = require("jsonwebtoken");


module.exports.genrateToken = (payload) => {
    try {
        return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "24h" });
    } catch (error) {
        throw new Error("Failed to generate token");
    }
}

module.exports.verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw new Error("Invalid token");
    }
}