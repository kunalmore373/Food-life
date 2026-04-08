const foodPartnerModel = require ( '../models/foodpartner.model' ) ;
const foodModel = require ( '../models/food.model' ) ;
const foodModel = require('../models/food.model');

async function getFoodPartnerById ( req , res ) {
    try {
        const foodPartner = await foodPartnerModel.findById ( req.params.id ) ;
        const  foodItemsByFoodPartner = await foodModel.find ( { foodPartner : req.params.id } ) ;
        if ( !foodPartner ) {
            return res.status ( 404 ).json ( { message : "Food partner not found" } ) ;
        }
        return res.status ( 200 ).json ( { 
            message : "Food partner details retrieved successfully" ,
            foodPartner :{
                ...foodPartner.toObject() ,
                foodItems : foodItemsByFoodPartner
            }
        } ) ;
    }
    catch ( err ) {
        console.error ( err ) ;
        return res.status ( 500 ).json ( { message : "Server error" } ) ;
    }
}

module.exports = {
    getFoodPartnerById
}