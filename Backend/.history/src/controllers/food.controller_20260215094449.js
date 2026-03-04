const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    res.send("food item created " ) ;
}


module.exports = {
    createFood
}