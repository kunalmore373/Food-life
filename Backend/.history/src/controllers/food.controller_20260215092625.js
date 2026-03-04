const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    req.console.log ( req.foodPartner ) ;
}


module.exports = {
    createFood
}