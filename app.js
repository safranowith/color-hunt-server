const express=require('express')

const app=express()
app.get('/',(reg,res)=>{
    res.status(200).send('message from the color-hunt server')
})
module.exports = {app}