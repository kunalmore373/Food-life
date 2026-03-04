const express = require('express');
const foodModel = require('../models/food.model');
const router = express.Router();
const auth = require('../middleware/auth.middleware');

router.post('/' , auth.foodPartnerAuth , post.controller ) ;



module.exports = router ;