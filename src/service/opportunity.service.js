const Opportunity = require("../models/opportunity.model");

exports.getAllOpportunities = async (req, res, next) => {
    try {
        const opportunities = await Opportunity.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: opportunities.length,
            data: opportunities,
        });
    } catch (error) {
        next(error);
    }
};

exports.getOpportunityById = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id)
            .populate("createdBy", "name email");

        if (!opportunity) {
            const error = new Error("Opportunity not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            data: opportunity,
        });
    } catch (error) {
        next(error);
    }
};

exports.createOpportunity = async (req, res, next) => {
    try {
        const opportunityData = {
            ...req.body,
            createdBy: req.user._id,
        };

        const opportunity = await Opportunity.create(opportunityData);
        await opportunity.populate("createdBy", "name email");

        res.status(201).json({
            success: true,
            message: "Opportunity created successfully",
            data: opportunity,
        });
    } catch (error) {
        next(error);
    }
};

exports.updateOpportunity = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            const error = new Error("Opportunity not found");
            error.statusCode = 404;
            return next(error);
        }

        if (opportunity.createdBy.toString() !== req.user._id.toString()) {
            const error = new Error("You are not authorized to update this opportunity");
            error.statusCode = 403;
            return next(error);
        }

        Object.assign(opportunity, req.body);
        await opportunity.save();
        await opportunity.populate("createdBy", "name email");

        res.status(200).json({
            success: true,
            message: "Opportunity updated successfully",
            data: opportunity,
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteOpportunity = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            const error = new Error("Opportunity not found");
            error.statusCode = 404;
            return next(error);
        }

        if (opportunity.createdBy.toString() !== req.user._id.toString()) {
            const error = new Error("You are not authorized to delete this opportunity");
            error.statusCode = 403;
            return next(error);
        }

        await opportunity.deleteOne();

        res.status(200).json({
            success: true,
            message: "Opportunity deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};
