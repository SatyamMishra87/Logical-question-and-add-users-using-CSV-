const mongoose = require("mongoose");

const menuSchema = mongoose.Schema({
    name: {
        type:String
    },
    price:{
        type:Number
    },
    image :{
        type:String,
        required : true
    }
})

const menuitemModel = mongoose.model("menuitemModel" , menuSchema);

module.exports =menuitemModel;