const opportunityService = require("../../service/opportunity.service");

exports.getAll = async (req, res, next) => {
    try {
        await opportunityService.getAllOpportunities(req, res, next);
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        await opportunityService.getOpportunityById(req, res, next);
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
    try {
        await opportunityService.createOpportunity(req, res, next);
    } catch (error) {
        next(error);
    }
};

exports.update = async (req, res, next) => {
    try {
        await opportunityService.updateOpportunity(req, res, next);
    } catch (error) {
        next(error);
    }
};

exports.remove = async (req, res, next) => {
    try {
        await opportunityService.deleteOpportunity(req, res, next);
    } catch (error) {
        next(error);
    }
};
