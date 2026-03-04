const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const foodController = require('../controllers/food.controller');

router.post('/' , auth.foodPartnerAuth , foodController.createFood ) ;



module.exports = router ;