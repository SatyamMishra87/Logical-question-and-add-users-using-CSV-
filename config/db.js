// const mongoose = require("mongoose");
// const mongourl = "mongodb://localhost:27017/newnode";
// const db = async () => {
//     try {
//        await mongoose.connect(mongourl);
//        console.log("connected11");
//     } catch (err) {
//         console.log(err);
//     }
// }


// mongoose.connect(mongourl);

// const db = mongoose.connection;

// db.on("connected", () => {
//     console.log("connected")
// })

// db.on("disconnected", () => {
//     console.log("disconnected")
// })
// db.on("error", (err) => {
//     console.log(err)
// })

// module.exports = db;



import mongoose from "mongoose";
const mongoDbUrl = "mongodb://localhost:27017/newnode";

export const dbconnect = async () =>{
    try {
        await mongoose.connect(mongoDbUrl);
        console.log("ho gya")
    } catch (error) {
        console.log("nhi hua bro" , error)
        process.exit(1);
    }
}
// mongoose.connect(mongoDbUrl);

// const db = mongoose.connection;

// db.on("connected" , ()=>{
//     console.log("db connected")
// })

// db.on("disconnected" , ()=>{
//     console.log("db disconnected")
// })

// db.on("error" , (err)=>{
//     console.log("db connected" , err)
// });

// export default db ;

