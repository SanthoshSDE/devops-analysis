const mongoose = require('mongoose')

const databaseConn = async ()=>{
    try {
        const uri = process.env.DATABASE_URI
        const db = await mongoose.connect(uri)
        if(db){
            console.log('Database connected successfully')
        } else {
            throw new Error('Database connection failed')
        }
    } catch (error) {
        throw new Error(error.message)
    }
}

module.exports = databaseConn;
