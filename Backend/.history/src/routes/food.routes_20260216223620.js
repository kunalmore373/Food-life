const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const foodController = require('../controllers/food.controller');
const multer = require ('multer') ;

const upload = multer ({
    storage : multer.m
})

router.post('/' , authMiddleware.foodPartnerAuth , foodController.createFood ) ;



module.exports = router ;