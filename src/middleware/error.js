module.exports.errorHandler = (err, req, res, next) => {
    try {
        const statusCode = err.statusCode || 500;
        const message = err.message || "Internal server error";
        res.status(statusCode).json({ message });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports.notFound = (req, res, next) => {
    res.status(404).json({ message: "Not found" });
}

module.exports.validationError = (err, req, res, next) => {
    const statusCode = 400;
    const message = err.message || "Invalid data";
    res.status(statusCode).json({ message });
}

