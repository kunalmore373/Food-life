const express = require('express');
const foodModel = require('../models/food.model');
const router = express.Router();
const auth = require('../middleware/auth.middleware');

router.post('/' , auth.middleware , post.controller ) ;



module.exports = router ;