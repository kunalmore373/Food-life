const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require ( '../models/user.model') ;
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET ;

async function foodPartnerAuth ( req , res , next ) {
    const token = req.cookies.token ;

    if ( !token) {
        return res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }

    try{
        const decoded = jwt.verify ( token , JWT_SECRET ) ;

        const foodPartner = await foodPartnerModel.findById ( decoded.id ) ;

        if ( !foodPartner ){
            return res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
        }
        else{
            req.foodPartner = foodPartner ;
            next ( ) ;
        }
    }
    catch ( error ) {
        res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }
}

async function foodUserAuth ( req , res , next ) {
    const token = req.cookies.token ;

    if ( !token) {
        return res.status ( 401 ).json ( { message : "Please verify first" } ) ;
    }

    try{
        const decoded = jwt.verify (token , JWT_SECRET ) ;
        const user = await userModel.findById ( decoded.id ) ;
        
        if ( !user ){
            return res.status ( 401 ).json ({ message : "Unauthorized" }) ;
        }
        else {
            req.user = user ;
            next() ;
        }
    }
    catch(err){
        res.status ( 401 ).json ( { message : "Unauthorized" } ) ;
    }
}

module.exports = {
    foodPartnerAuth,
    foodUserAuth
}
