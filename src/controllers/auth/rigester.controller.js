const { registerService } = require("../../service/register.service");

module.exports.register = async (req, res, next) => {
    try {
        await registerService(req, res, next);
    } catch (error) {
        next(error);
    }
}