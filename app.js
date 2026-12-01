import express from 'express'
import dns from 'node:dns'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import connectDB from './src/configs/db.configs.js'
import Todo from './src/models/todo.model.js'
import methodOverride from 'method-override'

dns.setServers(['4.4.4.4', '8.8.8.8'])

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))

await connectDB()


app.get('/',(req,res)=>{
    res.render('home.ejs')
})




app.use((error, req, res, next) => {
    console.error(error)
    res.status(500).send('Something went wrong while processing your request.')
})

app.listen(8000, () => {
    console.log('APP IS LISTING ON PORT 8000')
})