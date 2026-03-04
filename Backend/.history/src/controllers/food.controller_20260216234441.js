const express = require('express');
const foodModel = require('../models/food.model');

async function createFood ( req , res ) {
    console.log ( req.foodPartner ) ;
    console.log ( req.body ) ;
    console.log ( req.file ) ;

    const fileUploadResult = awit 

    res.send("food item created " ) ;
}


module.exports = {
    createFood
}