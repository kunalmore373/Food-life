const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

/* /api/food-partner/:id */
router.get("/:id" , authMiddleware.foodPartnerAuth , foodPartnerController.getFoodPartnerById ) ;


module.exports = router;