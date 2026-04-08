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

router.post ('/like' , authMiddleware.foodUserAuth , foodController.likeFood ) ; 

router.post('/save' , authMiddleware.foodUserAuth , foodController.saveFood ) ;


router.get('/saved' , authMiddleware.foodUserAuth , foodController.getSavedFoods ) ;
router.get('/liked' , authMiddleware.foodUserAuth , foodController.getLikedFoods ) ;

module.exports = router ;