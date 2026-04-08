const mongoose = require('mongoose');



const likeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true 
    },
    foodItem: { 
        type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem', required: true 
    },
    LikeCount : {
        type : Number , default : 0 
    } ,
}, { timestamps: true });

const Like = mongoose.model('Like', likeSchema);
module.ex ports = Like ;