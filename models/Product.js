const mongoose =  require("mongoose");

const productSchema = new mongoose.Schema({
    productName : {
        type : String,
        required : [true , "prdoduct name is required"],
        minLength  :[3 , "name must be at least 3 character"]
    },
    price:{
        type : Number,
        required :  [true , "price is required"],
        min : [1 , "price must be positive"]
    },
    quantity : {
        type : Number,
        required :  [true , "quantity is required"],
        min : [1 , "quantity must be positive"]
    },
    addedBy :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    }
});

module.exports = mongoose.model("product" , productSchema);