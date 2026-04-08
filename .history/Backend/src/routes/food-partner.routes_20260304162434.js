const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

/* /api/food-partner/:id */
// public endpoint for viewing a food partner's profile; no authentication required
router.get("/:id", foodPartnerController.getFoodPartnerById);


module.exports = router;