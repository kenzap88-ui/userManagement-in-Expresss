const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    userName:String,
    photo:String
},
{
    timestamps: true
})

module.exports = mongoose.model("User",userSchema)