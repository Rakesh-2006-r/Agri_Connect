const express = require("express");
const router = express.Router();
const requirementController = require("../controllers/requirementController");

router.post("/", requirementController.createRequirement);
router.get("/", requirementController.getRequirements);
router.post("/:id/responses", requirementController.addResponse);

module.exports = router;
