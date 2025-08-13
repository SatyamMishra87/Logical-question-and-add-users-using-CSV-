// const http = require("http");


// const server = http.createServer((req , res) =>{
//     res.writeHead(200, { 'Content-Type': 'application/json' });
//     res.end()
// });

// server.listen(4000 , ()=>{
//     console.log("server is running")
// }) 



// const express = require("express");
// const app = express();
// app.use(express.json());
// const db = require("./config/db");
// db();
// const user = require("./routes/user")
// app.use("/" ,user);

// const emp = require("./routes/emp");
// app.use("/" , emp);


// const Product = require("./routes/productRouter");
// app.use("/" , Product);

// const Cart = require("./routes/cart");
// app.use("/" , Cart);


// // const arr = [];
// // app.post('/add', (req, res) => {
// //     const data = req.body;
// //     arr.push(data);
// //    console.log(data);
// //     res.status(200).json({ msg: "added successfully" });
// // });




// app.get('/get', (req, res) => {
//     res.json({arr});
// })

// app.patch("/update/:id", (req, res) => {
//     const data = req.body;
//     const id = parseInt(req.params.id);

//     arr[id] = data;

//     res.send("updated");

// })


// app.delete("/delete/:id", (req, res) => {
//     const id = parent(req.params.id);
//     arr.splice(id, 1);
//     res.status(200).json({ msg: "deleted" })
// })


// app.listen(5000, () => {
//     console.log(`server is runing on port number `);
// })



import express from "express";

const app = express();
import {dbconnect} from "./config/db.js";
dbconnect();

app.use(express.json());


app.listen(5000 , ()=>{
    console.log("server is running");
})