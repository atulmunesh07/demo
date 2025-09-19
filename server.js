const express = require('express')
require("dotenv/config")

const app = express()

const Port = process.env.Port || 3000

app.get('/',(req,res)=>{
    res.send("<h1>Hello server</h1>")
})

app.get('/home',(req,res)=>{

    res.send("<h1>home page</h1>")

})


app.listen(Port,()=>{
    console.log("Server run On Port : " + Port)
})