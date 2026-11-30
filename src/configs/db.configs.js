import mongoose from 'mongoose'

const mongoDbUrl = process.env.MONGO_DB_URL ?? 'mongodb://127.0.0.1:27017/todo'

export default async function connectDB() {
    try{
        await mongoose.connect(mongoDbUrl)
        console.log(`MongoDB Connected`)
    }
    catch(error){
        console.log("MongoDb Connection Failed: ",error.message)
        process.exit(1)
    }
}