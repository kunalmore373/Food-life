const foodPartnerModel = require ( '../models/foodpartner.model' ) ;
const foodModel = require ( '../models/food.model' ) ;
const storageService = require('../services/storage.service');
const { v4: uuid } = require ('uuid') ;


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

async function updateLogo(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        const foodPartner = req.foodPartner;
        const logoUrl = await storageService.uploadFile(req.file.buffer, uuid());

        await foodPartnerModel.findByIdAndUpdate(foodPartner._id, { logo: logoUrl });

        res.status(200).json({ message: "Logo updated", logo: logoUrl });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {
    getFoodPartnerById,
    updateLogo
}