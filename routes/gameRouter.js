import {Router} from "express"
import prisma from "./db.js"
const gameRouter=Router()

gameRouter.get("/",async(req,res)=>{
    try{
      const  gameLevels=await prisma.game.findMany({
            orderBy:{level:"asc"}
        })
        res.json({
        success:"Game all set.Begin when ready.",
        data:gameLevels
    })
    return

    }catch(e){
        console.log("Failed to fetch game Data becouse..",e)
        res.json({
        error:"Failed to fetch game Data."
    })
    return
    }

})

export default gameRouter