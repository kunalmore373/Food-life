const express = require('express'); 

const router = express.Router(); 


router.post('/user/login' , ( req , res) => {
    res.json({ message: 'Login page' });
});



module.exports = router;
