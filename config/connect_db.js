require("dotenv").config();

const dns = require('dns')
dns.setServers(['1.1.1.1', '8.8.8.8'])


const mongoose = require('mongoose')

const connectDB = async ()=>{
try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('DB Connected')
} catch (error) {
    console.log(error)
}
}
module.exports = connectDB