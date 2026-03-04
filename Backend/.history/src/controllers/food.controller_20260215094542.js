const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    console.log ( foodPar ) ;
    res.send("food item created " ) ;
}


module.exports = {
    createFood
}