const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true,
        enum: ["admin", "manager", "user"],
        default: "user"
    }
});


userSchema.pre("save", async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const sltvaue = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, sltvaue);
        next();
    } catch (error) {
        return next(error);
    }
});

userSchema.methods.comparePssword = async function(enterpass) {
    return await bcrypt.compare(enterpass, this.password);
}




module.exports = mongoose.model("user", userSchema);