import express from 'express'
import { configDotenv } from 'dotenv'

configDotenv();

const app = express()
const PORT = process.env.PORT || 5000
app.get('/',(req,res)=>{
res.json({'status':'ball ji'})
})
app.get('/health',(req,res)=>{
    res.send('ok')
})
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})