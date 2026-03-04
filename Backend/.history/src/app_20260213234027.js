const express = require ( 'express' ) ;

const app = express ( ) ;

app.use ( express.json ( ) ) ;
app.use ( express.urlencoded ( { extended : true } ) ) ;
a

app.get('/' , ( req , res ) =>{
    res.send ( 'Hello World' ) ;
}) ;


module.exports = app ;