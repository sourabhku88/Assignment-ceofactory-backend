const { loginService } = require("../../service/login.service");

module.exports.login = async (req, res, next) => {
    try {
        await loginService(req, res, next);
    } catch (error) {
        next(error);
    }
}