const express=require('express')
const { createPalette } = require('../modules/palette')
const router=express.Router()

router.get('/all',(reg,res)=>{
    const {skip=0,count=50}=reg.query
    res.status(200).json({skip,count})
    next()
})

router.post('/create',express.json(),(reg,res)=>{
    try{
    // console.log(reg.body)
    const {colors}=reg.body
    const palette=createPalette({colors,userName:'develop'})
    res.locals['response-content']=JSON.stringify(palette)
    res.status(201).json(palette)
}

    catch(error){
        // console.log(error)
        res.locals['response-content']=error
        res.status(500).send(error.message)
    }
    next()
})
module.exports=router