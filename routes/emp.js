const express = require("express");
const router = express.Router();
const emp = require("../models/emp");
const user = require("../models/user");
const menu = require("../models/menu");
const { jwtMiddleware, authorizerole,createToken } = require("../middleware/jwtMiddleware")

const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");


const storage = multer.diskStorage( {
    destination : (req , file , cb) =>{
        cb(null ,"uploads/");
    },
    filename : (req , file , cb) =>{
        cb(null , file.originalname);
    }
})


const upload = multer({storage});

router.post("/uploads" , jwtMiddleware , upload.single("file") ,async (req ,res)=>{
    const results =[];
    const filePath = req.file.path;
    fs.createReadStream(filePath)
    .pipe(csv())
    .on("data" , (data) =>{
        results.push({
            empname : data.empname,
            department  : data.department,
            salary : data.salary,
            addedBy : req.userdata.id
        });
    })
    .on("end" ,async()=>{
     
        await emp.insertMany(results);
        fs.unlinkSync(filePath);
        res.status(200).json({msg : "added"})
    });

});


router.get("/empdetail" ,jwtMiddleware, authorizerole("admin") , async(req , res) =>{

    const empdetail  = await emp.find({addedBy  : req.userdata.id }).populate("addedBy");
    res.json({empdetail});
})


router.get("/allemp" ,jwtMiddleware , authorizerole("admin"), async(req , res)=>{
   const empd = await emp.find().populate("addedBy");
   console.log(empd)
   res.json(empd);
})

router.post("/upload" ,  upload.single("image") ,async (req ,res)=>{
  const image  = req.file ? req.file.filename : null;
  const { name, price } = req.body;

  if(!image){
    return res.status(400).json({ msg: "Image not uploaded" });
  }
  const menuitem = new menu({
    name,
    price,
    image
  })

await menuitem.save();
res.status(200).json({msg : "added"})
});

module.exports = router;