const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    console.log ( foodPartner ) ;
    res.send("food item created " ) ;
}


module.exports = {
    createFood
}