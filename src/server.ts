import "dotenv/config"
import express, {Request, Response} from 'express'
const app = express()
const PORT = process.env.PORT

app.use(express.json())

app.get('/',(req: Request,res: Response): any=>{
    return res.json({message:`Welcome to Docker Learning ENV: ${process.env.NODE_ENV}`, port: PORT})
})

app.listen(PORT,()=>{
    console.log(`Listening on PORT ${PORT}`)
})
