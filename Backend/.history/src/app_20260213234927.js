const cookieParser = require('cookie-parser');
const express = require ( 'express' ) ;
const 
const app = express ( ) ;

app.use ( express.json ( ) ) ;
app.use ( express.urlencoded ( { extended : true } ) ) ;
app.use ( cookieParser() ) ;

app.get('/' , ( req , res ) =>{
    res.send ( 'Hello World' ) ;
}) ;


module.exports = app ;