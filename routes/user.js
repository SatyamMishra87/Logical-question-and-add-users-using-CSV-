const express = require("express");
const user = require("../models/user");
const router = express.Router();

const { jwtMiddleware, authorizerole,createToken } = require("../middleware/jwtMiddleware")

router.post("/register", async (req, res) => {

    try {
        const data = req.body;

        const userdata = new user(data);

        await userdata.save();
        res.status(200).json({ msg: "register successfully" })
    } catch (error) {
        res.status(500).json({ msg: "internal server error" })
        console.log(error)
    }



})



router.post("/login", async (req, res) => {

    try {
        const { email, password } = req.body;
        const userdata = await user.findOne({ email });
        console.log(typeof password)
        if (!userdata) {
            return res.status(404).json({ msg: "user not found" });
        }

        const isMatch = await userdata.comparePssword(password);
       
        if (!isMatch) {
            return res.status(400).json({ msg: "invelid cridentials" })
        }
        const token = createToken(userdata);
        res.json({ token });


    } catch (error) {
        res.status(500).json({ msg: "internal server error" })
        console.log(error)
    }



})


router.get("/profile",jwtMiddleware ,authorizerole("manager","admin"),async (req, res) => {
    const data = req.userdata;
    console.log(data)
    const userd = await user.findOne({email:data.email});
    res.json({ userd });

})
module.exports = router;