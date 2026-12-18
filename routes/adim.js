import {Router} from "express"
import "dotenv/config";
import jsonwebtoken from "jsonwebtoken"



const adminRouter=Router()

adminRouter.post("/",(req,res)=>{
    const adminEmail=process.env.EMAIL
    const adminPassword=process.env.PASSWORD

    const {email,password}=req.body

    if(adminEmail !== email){
        res.json({
            error:"Incorrect Admin Email"
        })
        return
    }
    if(adminPassword !== password){
        res.json({
            error:"Incorrect Admin Password"
        })
        return
    }

    jsonwebtoken.sign(
        {
            email:adminEmail,
            role:"Admin"
        },
               
                process.env.SECRET_KEY,
               
                (error,token) => {
                    if (error) {
                        console.log("error occured check...",error)
                        return res.json({
            error:error.message
            
        })
                    }
    
                    res.json({
                        success: "your are now Admin",
                        token,
                       
                    });
                }
            );
    
    

})

export default adminRouter
