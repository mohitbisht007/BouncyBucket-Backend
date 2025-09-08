import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import userRouter from "./routes/user.routes.js"

dotenv.config()
const app = express()

mongoose.connect(process.env.MONGO_URI)
.then(console.log("DB Connected"))
.catch(error => console.log(error))

app.use(express.json())
app.use("/api", userRouter)

app.get("/", (req, res) => {
    res.send("Home Route")
})

app.listen(process.env.PORT, () => {
    console.log("App is Running")
})
