const { default: mongoose } = require('mongoose')
const db = require('mongoose') 

const tetrisSchema = new mongoose.Schema({
    user: {type:mongoose.Schema.Types.ObjectId, ref: "User"},
    score: {type: Number, required:true},
    date:{type: Date, default:Date.now}
})

module.exports = mongoose.model("TetrisScore", tetrisSchema)