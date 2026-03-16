const express= require('express');

const app=express();

app.use((req,res)=>{
    res.send("Hi this is Aswanth")
})

app.listen(1812,()=>{
    console.log("server connected successfully");
});