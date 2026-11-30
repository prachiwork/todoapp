import express from 'express'
import dns from 'node:dns'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import connectDB from './src/configs/db.configs.js'
import Todo from './src/models/todo.model.js'

dns.setServers(['4.4.4.4', '8.8.8.8'])

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))

await connectDB()

app.get('/', async (req, res, next) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 }).lean()
        res.render('index', { todos, error: null })
    } catch (error) {
        next(error)
    }
})

app.post('/todos', async (req, res, next) => {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : ''
    const description = typeof req.body.description === 'string' ? req.body.description.trim() : ''

    if (!title || !description) {
        try {
            const todos = await Todo.find().sort({ createdAt: -1 }).lean()
            return res.status(400).render('index', {
                todos,
                error: 'Please enter both a title and a description.'
            })
        } catch (error) {
            return next(error)
        }
    }

    try {
        await Todo.create({ title, description })
        res.redirect('/')
    } catch (error) {
        next(error)
    }
})

app.use((error, req, res, next) => {
    console.error(error)
    res.status(500).send('Something went wrong while processing your request.')
})

app.listen(8000, () => {
    console.log('APP IS LISTING ON PORT 8000')
})