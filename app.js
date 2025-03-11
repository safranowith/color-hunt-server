const express=require('express')
const paletteRouter=require('./routers/palette')
const app=express()
const {startLogger,endLogger}=require('./utils/middlewares/logger')
app.use(startLogger)
app.get('/',(reg,res,next)=>{
    res.locals['response-content']='message from the color-hunt server'
    res.status(200).send('message from the color-hunt server')
    next()
})
app.use('/palette',paletteRouter)

app.use('/*',(reg,res,next)=>{
    if(!res.headersSent){
    res.locals['response-content']=`${reg.baseUrl} not found`
    res.status(404).send(`${reg.baseUrl} not found 🐈`)
    }
    next()
}) 

app.use(endLogger)

module.exports = {app}