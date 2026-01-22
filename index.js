require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT


app.use(express.json())

app.get('/',(req,res)=>{
    return res.status(200).json({message:`Docker Hello World ENV:${process.env.NODE_ENV}`});
})

app.listen(PORT, ()=>{
    console.log(`Listening on PORT ${PORT}`)
})