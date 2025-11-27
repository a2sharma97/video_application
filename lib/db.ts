// database connection

import mongoose from "mongoose"


const MONGODB_URI = process.env.MONGODB_URI!

if(!MONGODB_URI) {
    throw new Error("Please define mongo_uri in env variables")
}

let cached = global.mongoose //if db is already created then do not create it again.
console.log("cached ", cached)

if(!cached) {
    cached = global.mongoose = {conn: null, promise: null}
}

export async function connectToDatabase() {
    if(cached.conn) {
        console.log("connection from database", cached.conn)
        return cached.conn
    }

    if(!cached.promise) {
        console.log("check if promise is not receive", cached.promise)
        const opts = {
            bufferCommands: true,
            maxPoolSize: 10
        }
        const mongo_connetion = mongoose
        .connect(MONGODB_URI, opts)
        .then(() => mongoose.connection)
        console.log("mongoDB connection :", mongo_connetion)
    } 

    try {
        cached.conn = await cached.promise
    } catch (error) {
        cached.promise = null
        throw error
    }

    cached.conn
}