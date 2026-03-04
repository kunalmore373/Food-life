const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const foodController = require('../controllers/food.controller');

router.post('/' , auth.foodPartnerAuth , food.createFood ) ;



module.exports = router ;