const express = require('express');
const foodModel = require('../models/food.model');
const router = express.Router();


router.post('/' , auth.middleware , post.controller ) ;
 



module.exports = router ;