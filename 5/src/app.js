import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

// app.use(cors())
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded())
app.use(express.static("public"))
app.use(cookieParser())

// Routes Import
import userRouter from "./routes/user.routes.js"

// Routes Declaration
app.use("/api/v1/users", userRouter)   //http://localhost:8000/api/v1/users/register

// app.use((err, req, res, next) => {
//   if (err) {
//     console.error(err.message);
//     res.status(400).json({ error: "Malformed request or upload error" });
//   } else {
//     next();
//   }
// });


// app.get("/", (req, res) => {
//     res.send("Server Working ✅");
// });

export { app }