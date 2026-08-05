const mongoose = require('mongoose')

const authModel =new mongoose.Schema({
    email: String,
    password: String,
    name:String
},
{
    versionKey:false
}
)

module.exports = mongoose.model('Auth',authModel,'auths')