const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true,
        },

        contactPerson: {
            type: String,
            required: true,
            trim: true,
        },

        contactEmail: {
            type: String,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
        },

        contactPhone: {
            type: String,
            trim: true,
        },

        requirement: {
            type: String,
            required: true,
        },

        dealValue: {
            type: Number,
            default: 0,
            min: 0,
        },

        stage: {
            type: String,
            enum: ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"],
            default: "New",
            index: true,
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
            index: true,
        },

        nextFollowUpDate: {
            type: Date,
            default: null,
            index: true,
        },

        notes: {
            type: String,
            default: "",
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

opportunitySchema.index({ stage: 1, priority: 1, createdAt: -1 });

module.exports = mongoose.model("Opportunity", opportunitySchema);