const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");

module.exports.registerService = async (req, res, next) => {
    try {
        const { email, password, name } = req.body;
        const userExists = await userModel.findOne({ email });
        if (userExists) {
            const error = new Error("User already exists");
            error.statusCode = 400;
            next(error);
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            name: name,
            email: email,
            password: hashedPassword,
        })

        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (error) {
        next(error);
    }
}