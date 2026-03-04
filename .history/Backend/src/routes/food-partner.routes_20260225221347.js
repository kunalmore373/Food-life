const express = require('express');
const { foodPartnerAuth } = require('../middleware/auth.middleware');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

/* /api/food-partner/:id */
router.get("/:id" , foodPartnerAuth , foodPartnerController.getFoodPartnerById ) ;


module.exports = router;