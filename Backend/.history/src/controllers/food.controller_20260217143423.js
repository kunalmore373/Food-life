const express = require('express');
const foodModel = require('../models/food.model');
const storageService = require ( "../services/storage.service") ;
const { v4: uuid } = require ('uuid') ;

async function createFood ( req , res ) {
    console.log ( req.foodPartner ) ;

// {
//   fieldname: 'video',
//   originalname: '14673092_1080_1920_60fps.mp4',
//   encoding: '7bit',
//   mimetype: 'video/mp4',
//   buffer: <Buffer 00 00 00 1c 66 74 79 70 69 73 6f 35 00 00 02 00 69 73 6f 35 69 73 6f 36 6d 70 34 31 00 00 03 18 6d 6f 6f 76 00 00 00 6c 6d 76 68 64 00 00 00 00 00 00 ... 6912664 more bytes>,
//   size: 6912714
// }
    console.log ( req.body ) ;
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