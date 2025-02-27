const express=require('express')

const app=express()
app.get('/',(reg,res)=>{
    res.status(200).send('message from the color-hunt server')
})
app.get('/color/:color',(reg,res)=>{
    res.status(200).send(` the selected color is ${reg.params.color}`)
})
app.use('/*',(reg,res)=>{
    res.status(404).send(`${reg.baseUrl} not found 🐈`)
})

module.exports = {app}