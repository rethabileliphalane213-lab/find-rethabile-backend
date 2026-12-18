import {Router} from "express"
const configRouter=Router()
import prisma from "./db.js"


configRouter.post("/",async(req,res)=>{
   const{level,x_cordinates,y_cordinates,width}=req.body
   console.log(req.body)

   try{
 const levelExist = await prisma.game.findUnique({
                where: { level:Number(level) }
            });

            if(levelExist){
                res.json({
                    error:`sorry level ${level} already exists in the Game `
                })
                return
            }
             const newLevel = await prisma.game.create({
    data: {
        level:Number(level),
        x_cordinates:Number(x_cordinates),
        y_cordinates:Number(y_cordinates),
        width:Number(width)

    }
});
res.json({
    success:"new Game Level has been added"
})
return
   }catch(e){
    console.log("failed to save game level check",e)
    res.json({
    error:"Failed to Save Game Level"
})
return
   }
})

export default configRouter
