// require('dotenv').config({path: "./env"})
import dotenv from "dotenv"
dotenv.config({
    path: './.env'
})
import connectDB from "./db/index.js";
import { app } from "./app.js";

// For MongoDB error that not resolveusing Anything
import dns from "dns"
dns.setServers(["1.1.1.1", "8.8.8.8"])

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server Is Running On Port: ${process.env.PORT}`)
    })
    app.on("error", (error) => {
        console.log("ERROR", error)
        throw error
      })
})
.catch( (err) => {
    console.log("MongoDB Connection error", err)
})
// console.log("URI Check:", process.env.MONGODB_URI);





// import express from "express"
// const app = express()

// ( async () => {
//     try {
//       await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
//       app.on("error", (error) => {
//         console.log("ERROR", error)
//         throw error
//       })

//       app.listen(process.env.PORT, ()=>{
//         console.log(`App is listen on PORT ${process.env.PORT}`)
//       })
//     } catch (error) {
//         console.log("ERROR:", error)
//     }
// })()

