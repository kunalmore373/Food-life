const express = require('express');
const foodModel = require('../models/food.model');
const router = express.Router();


router.post('/' , auth.middleware , async ( req , res ) => {
    try {
        const food = await foodModel.create ( {




module.exports = router ;