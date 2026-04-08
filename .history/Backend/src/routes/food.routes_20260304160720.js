const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const foodController = require('../controllers/food.controller');
const multer = require ('multer') ;

const upload = multer ({
    storage : multer.memoryStorage(),
})

router.post('/' , authMiddleware.foodPartnerAuth , upload.single("video") , foodController.createFood ) ;

router.get('/' , authMiddleware.foodUserAuth , foodController.getFoodItems ) ;

router.get('/food-partner/:id' , authMiddleware.foodPartnerAuth , foodController.getFoodItemsByFoodPartner ) ;

module.exports = router ;