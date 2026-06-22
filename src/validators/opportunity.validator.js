const Joi = require("joi");

exports.createOpportunitySchema = Joi.object({
    companyName: Joi.string().trim().required(),
    contactPerson: Joi.string().trim().required(),
    contactEmail: Joi.string().email({ tlds: { allow: false } }).trim().optional(),
    contactPhone: Joi.string().trim().optional(),
    requirement: Joi.string().required(),
    dealValue: Joi.number().min(0).optional(),
    stage: Joi.string().valid("New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost").optional(),
    priority: Joi.string().valid("Low", "Medium", "High").optional(),
    nextFollowUpDate: Joi.date().iso().allow(null).optional(),
    notes: Joi.string().allow("").optional(),
});

exports.updateOpportunitySchema = Joi.object({
    companyName: Joi.string().trim().optional(),
    contactPerson: Joi.string().trim().optional(),
    contactEmail: Joi.string().email({ tlds: { allow: false } }).trim().optional(),
    contactPhone: Joi.string().trim().optional(),
    requirement: Joi.string().optional(),
    dealValue: Joi.number().min(0).optional(),
    stage: Joi.string().valid("New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost").optional(),
    priority: Joi.string().valid("Low", "Medium", "High").optional(),
    nextFollowUpDate: Joi.date().iso().allow(null).optional(),
    notes: Joi.string().allow("").optional(),
});
