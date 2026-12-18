import express from "express"
const app=express()
import cors from "./routes/cors.js"
import gameRouter from "./routes/gameRouter.js"
import adminRouter from "./routes/adim.js"
import configRouter from "./routes/configRouter.js"
import StageCompleteRouter from "./routes/completeRouter.js"

app.use(cors)
app.use(express.json());
app.use("/",gameRouter)
app.use("/admin",adminRouter)
app.use("/gameConfig",configRouter)
app.use("/complete",StageCompleteRouter)

const port=3000||4000

app.listen(port,()=>console.log("app is running on port",port))