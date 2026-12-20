import {Router} from "express"
import prisma from "./db.js"

const StageCompleteRouter=Router()

StageCompleteRouter.post("/",async(req,res)=>{
    console.log(req.body)
    const {level,x_cordinates,y_cordinates}=req.body
    
    if(!level){
        res.json({
            error:"Game Level Not Registered"
        })
        return
    }

    try{
       const gameLevelExist=await prisma.game.findUnique({
                where: { level:Number(level) }
            });

            if(!gameLevelExist){
                res.json({
            error:"Game Level Not Registered"
        })
        return
            }

            const found =
    x_cordinates >= gameLevelExist.x_cordinates &&
    x_cordinates <= gameLevelExist.x_cordinates + gameLevelExist.width &&
    y_cordinates >= gameLevelExist.y_cordinates &&
    y_cordinates <= gameLevelExist.y_cordinates + gameLevelExist.width;
    if(found){
          res.json({
            success:"Congradulations. you found Him!"
        })
        return
    }
    const responses=["Look Harder!","Opps! wrong  guy","Thats not Rethabile","Try Calling his cell","Maybe he left","He's here somewhere"]
    const rendom=Math.floor(Math.random()*responses.length)
     res.json({
            error:responses[rendom]
        })
        return
    
    }catch(e){

    }
})


export default StageCompleteRouter
