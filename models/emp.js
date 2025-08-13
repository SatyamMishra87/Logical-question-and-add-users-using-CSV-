const mongoose = require("mongoose");
const user  = require("./user")

const empSchema  = new mongoose.Schema({
    empname : String,
    department : String,
    Salary : Number,
    addedBy:{
        type :mongoose.Schema.Types.ObjectId,
        ref : "user"
    }
});

const emp = mongoose.model("emp" , empSchema);
module.exports  = emp;