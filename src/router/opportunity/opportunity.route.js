const express = require("express");
const {
    getAll,
    getById,
    create,
    update,
    remove,
} = require("../../controllers/opportunity/opportunity.controller");
const authenticate = require("../../middleware/auth");
const validate = require("../../middleware/validate");
const {
    createOpportunitySchema,
    updateOpportunitySchema,
} = require("../../validators/opportunity.validator");

const router = express.Router();

router.use(authenticate);

router.get("/", getAll);
router.post("/", validate(createOpportunitySchema), create);
router.get("/:id", getById);
router.put("/:id", validate(updateOpportunitySchema), update);
router.delete("/:id", remove);

module.exports = router;
