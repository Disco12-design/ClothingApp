import mongoose from "mongoose"

const connctDB = async () => {

    mongoose.connection.on("connected", ()=>{
        console.log("MongoDB connected")
    })

    await mongoose.connect(process.env.MONGODB_URI as string)
}

export default connctDB