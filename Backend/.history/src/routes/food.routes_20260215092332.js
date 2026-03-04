const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const

router.post('/' , auth.foodPartnerAuth , food.controller ) ;



module.exports = router ;