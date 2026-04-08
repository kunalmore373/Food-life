const mongoose = require ( 'mongoose' ) ;

function connectDB ( ) {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/food-life" ;
    mongoose.connect ( uri ) .then ( ( ) =>{
        console.log ( 'Connected to MongoDB' ) ;
    } ) .catch ( ( err ) =>{
        console.error ( 'Error connecting to MongoDB' , err ) ;
    } ) ;
}

module.exports = connectDB ;