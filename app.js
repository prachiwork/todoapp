import express from 'express'
import dns from 'node:dns'
import connectDB from './src/configs/db.configs.js'

dns.setServers(['4.4.4.4', '8.8.8.8'])

const app = express()
await connectDB()

app.get('/',(req,res)=>{
    res.send("HOME PAGE")
})


app.listen(8000,()=>{
    console.log('APP IS LISTING ON PORT 8000')
})