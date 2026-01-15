require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT


app.use(express.json())

app.get('/',(req,res)=>{
    let message = ''
    if(process.env.NODE_ENV === "production"){
        message = "Hello World from Docker Production ENV"
    }else {
        message = "Hello World from Docker Development ENV"
    }
    // message = `${message} with volumes`
    return res.status(200).json({message});
})

app.listen(PORT, ()=>{
    console.log(`Listening on PORT ${PORT}`)
})