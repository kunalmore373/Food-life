const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    req.send("Create food item" ) ;
}


module.exports = {
    createFood
}