const express = require('express');
const foodModel = require('../models/food.model');
const storageService = require ( "../services/storage.service") ;
const { v4: uuid } = require ('uuid') ;
const likeModel = require('../models/like.model') ;
const saveModel = require('../models/save.model') ;


async function createFood ( req , res ) {
//     console.log ( req.foodPartner ) ;
// //     {
// //   _id: new ObjectId('699146c3fe848b87cfa0f4c7'),
// //   name: 'kunal',
// //   email: 'test1@gmail.com',
// //   password: '$2b$10$hja9ewWA4me.VMDLLDBr/ehBHFrkkUnqDiqdY6j8PWPdXycGLykpi',
// //   __v: 0
// // }


//     console.log ( req.body ) ;
//     // [Object: null prototype] {
// //   name: 'test-video',
// //   description: 'test-description'
// // }
//     console.log ( req.file ) ;
//     // {
// //   fieldname: 'video',
// //   originalname: '14673092_1080_1920_60fps.mp4',
// //   encoding: '7bit',
// //   mimetype: 'video/mp4',
// //   buffer: <Buffer 00 00 00 1c 66 74 79 70 69 73 6f 35 00 00 02 00 69 73 6f 35 69 73 6f 36 6d 70 34 31 00 00 03 18 6d 6f 6f 76 00 00 00 6c 6d 76 68 64 00 00 00 00 00 00 ... 6912664 more bytes>,
// //   size: 6912714
// // }

    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());
        const foodItem = await foodModel.create({
            name: req.body.name,
            video: fileUploadResult, // uploadFile returns the URL string
            description: req.body.description,
            foodPartner: req.foodPartner._id,
        });

        console.log(foodItem);
        return res.status(201).json({
            message: 'Food item created successfully',
            food: foodItem,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Failed to create food item', error: err.message });
    }
}


async function getFoodItems ( req , res ) {
    // populate foodPartner so frontend receives partner details (name, businessName, description, etc.)
    const foodItems = await foodModel.find({}).populate('foodPartner');
    res.status(200).json({
        message : "Food items fetched successfully",
        foodItems
    });
} 


async function likeFood ( req , res ) {

    const { foodId } = req.body ;
    const user = req.user ;

    const existingLike = await likeModel.findOne({ user: user._id, foodItem: foodId });
    if (existingLike) {
        await likeModel.deleteOne({ 
            user : user._id ,
            food : foodId ,
        })
            await foodModel.findByIdAndUpdate(foodId, { $inc: { likesCount: -1 } });

        return res.status(200).json({
            message : "Food item unliked"
        })
    }

    

    const newLike = await likeModel.create({
        user : user._id ,
        foodItem : foodId ,
    }) ;

        await foodModel.findByIdAndUpdate(foodId, { $inc: { likesCount: 1 } });

    res.status(200).json({
        message : "Food item liked",
        like : newLike ,
    }) ;
}

async function saveFood ( req , res ) {
    const { foodId } = req.body ;
    const user = req.user ;

    const isAlreadySaved = await saveModel.findOne({ user: user._id, foodItem: foodId });

    if (isAlreadySaved) {
        await saveModel.deleteOne({ user: user._id, foodItem: foodId });
        return res.status(200).json({
            message : "Food item removed from saved list"
        })
    }

    const save = await saveModel.create({
        user : user._id ,
        foodItem : foodId ,
    }) ;

    res.status(200).json({
        message : "Food item saved",
        save : save ,
    }) ;
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
}