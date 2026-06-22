const userModel = require("../models/user.model");
const { genrateToken } = require("../helper/genrateToken");

module.exports.loginService = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email }).select("+password");
        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            next(error);
            return;
        }
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            const error = new Error("Invalid password");
            error.statusCode = 401;
            next(error);
            return;
        }
        const token = genrateToken({ id: user._id });
        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        next(error);
    }
}