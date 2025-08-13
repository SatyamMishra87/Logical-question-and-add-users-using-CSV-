const express = require("express");
const Product = require("../models/Product");
const user = require("../models/user");
const { jwtMiddleware, authorizerole } = require("../middleware/jwtMiddleware");
const router = express.Router();


router.post("/add", jwtMiddleware, authorizerole("manager"), async (req, res) => {
    try {
        const { productName, price, quantity } = req.body;
        if (!productName || !price || !quantity) {
            return res.status(400).json({ msg: "product name and price and quantity is required" })
        }
        const product = new Product({ productName, price, quantity, addedBy: req.userdata.id });
        await product.save();

        res.status(201).json({ msg: "product created successfully", product });
    } catch (error) {
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors })
        }
        res.status(500).json({ msg: "internal sever error" });
    }

});


router.patch("/updateProduct/:id", jwtMiddleware, authorizerole("manager"), async (req, res) => {
    try {
        const pid = req.params.id;
        const data = req.body;

        const product = await Product.findByIdAndUpdate(pid, data, {
            new: true               // updated document return kare  
        });

        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        res.status(200).json({ msg: "Product updated successfully", product });
    } catch (error) {
        console.error("Update error:", error.message);
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors });
        }
        res.status(500).json({ msg: "Internal server error" });
    }
});

router.delete("/deleteProduct/:id", jwtMiddleware, authorizerole("manager"), async (req, res) => {
    try {
        const pid = req.params.id;

        const product = await Product.findByIdAndDelete(pid);     
        

        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        res.status(200).json({ msg: "Product deleted successfully", product });
    } catch (error) {
        console.error("Update error:", error.message);
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors });
        }
        res.status(500).json({ msg: "Internal server error" });
    }
});


router.get("/productAddedBy", jwtMiddleware, authorizerole("manager"), async (req, res) => {
    try {
        const product = await Product.find({addedBy : req.userdata.id}).populate("addedBy" , "id name , email") 
        

        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        res.status(200).json({ product });
    } catch (error) {
        console.error("Update error:", error.message);
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors });
        }
        res.status(500).json({ msg: "Internal server error" });
    }
});



router.get("/allp", async (req, res) => {
    try {
        const product = await Product.find()
        

        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        res.status(200).json({ product });
    } catch (error) {
        console.error("Update error:", error.message);
        if (error.name === "ValidationError") {
            const errors = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ errors });
        }
        res.status(500).json({ msg: "Internal server error" });
    }
});

module.exports = router;