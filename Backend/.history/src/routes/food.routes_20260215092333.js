const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const food = require('../controllers/food.controller');

router.post('/' , auth.foodPartnerAuth , food.controller ) ;



module.exports = router ;