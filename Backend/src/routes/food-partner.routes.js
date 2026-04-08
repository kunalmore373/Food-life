const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

/* /api/food-partner/:id */
// public endpoint for viewing a food partner's profile; no authentication required
router.get("/:id", foodPartnerController.getFoodPartnerById);

const multer = require ('multer') ;
const upload = multer ({ storage : multer.memoryStorage() })

router.post("/logo", authMiddleware.foodPartnerAuth, upload.single("logo"), foodPartnerController.updateLogo);

module.exports = router;