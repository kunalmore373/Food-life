const mongoose = require ( "mongoose" ) ; 

const foodPartnerSchema = new mongoose.Schema ({
    name : {
        type : String ,
        required : true
    } ,
    businessName : {
        type : String ,
        required : true
    } ,
    phone : {
        type : String ,
        required : true
    } ,
    email : {
        type : String ,
        required : true ,
        unique : true
    } ,
    password : {
        type : String ,
        required : true
    },
    address : {
        type : String ,
        required : true
    },
    logo: {
        type: String,
        default: "https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D"
    }
});

const foodPartnerModel = mongoose.model ( "FoodPartner" , foodPartnerSchema ) ;

module.exports = foodPartnerModel ;