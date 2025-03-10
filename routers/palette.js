const express=require('express')
const { createPalette } = require('../modules/palette')
const router=express.Router()

router.get('/all',(reg,res)=>{
    const {skip=0,count=50}=reg.query
    res.status(200).json({skip,count})
})

router.post('/create',express.json(),(reg,res)=>{
    try{
    // console.log(reg.body)
    const {colors}=reg.body
    const create=createPalette({colors,userName:'develop'})
    res.status(201).json({create})}

    catch(error){
        console.log(error)
        res.status(500).send(error.message)
    }
})
module.exports=router