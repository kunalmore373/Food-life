const express = require('express');
const foodModel = require('../models/food.model');
const storageService = require ( "../services/storage.service") ;
const { v4: uuid } = require ('uuid') ;

async function createFood ( req , res ) {
    console.log ( req.foodPartner ) ;
//     {
//   _id: new ObjectId('699146c3fe848b87cfa0f4c7'),
//   name: 'kunal',
//   email: 'test1@gmail.com',
//   password: '$2b$10$hja9ewWA4me.VMDLLDBr/ehBHFrkkUnqDiqdY6j8PWPdXycGLykpi',
//   __v: 0
// }


    console.log ( req.body ) ;
    // [Object: null prototype] {
//   name: 'test-video',
//   description: 'test-description'
// }
    console.log ( req.file ) ;

    const fileUploadResult = await storageService.uploadFile( req.file.buffer , uuid() ) ;
    // const foodItem = foodModel.create ({
    //     name : 
    // })
    res.send("food item created " ) ;
}


module.exports = {
    createFood
}