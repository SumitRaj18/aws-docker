import express from 'express'
import { configDotenv } from 'dotenv'

configDotenv();

const app = express()
const PORT = process.env.PORT
app.get('/',(req,res)=>{
res.json({'status':'ball ka beta'})
})
app.get('/health',(req,res)=>{
    res.send('ok')
})
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})