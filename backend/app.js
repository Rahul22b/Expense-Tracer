import express from "express"

const app=express();


app.get("/",(req,res)=>{
    return res.send("hello from backend")
})



app.listen(4000,()=>{
    console.log("hlo")
})
