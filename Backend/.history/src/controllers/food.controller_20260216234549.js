const express = require('express');
const foodModel = require('../models/food.model');
const storageService = require ( "../services/")

async function createFood ( req , res ) {
    console.log ( req.foodPartner ) ;
    console.log ( req.body ) ;
    console.log ( req.file ) ;

    const fileUploadResult = awit Storage.service.uploadFile ( req.file.buffer , "")

    res.send("food item created " ) ;
}


module.exports = {
    createFood
}