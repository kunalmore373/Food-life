const foodPartnerModel = require ( '../models/food-partner.model.js' ) ;

async function getFoodPartnerById ( req , res ) {
    try {
        const foodPartner = await foodPartnerModel.findById ( req.params.id ) ;