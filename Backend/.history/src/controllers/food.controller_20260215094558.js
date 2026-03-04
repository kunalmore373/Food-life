const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    console.log ( reqfoodPartner ) ;
    res.send("food item created " ) ;
}


module.exports = {
    createFood
}