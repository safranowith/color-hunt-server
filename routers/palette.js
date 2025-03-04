const express=require('express')
const router=express.Router()

router.get('/all',(reg,res)=>{
    const {skip=0,count=50}=reg.query
    res.status(200).json({skip,count})
})

router.post('/create',express.json(),(reg,res)=>{
    // console.log(reg.body)
    const {colors}=reg.body
    res.status(201).json({colors,id:1})
})
module.exports=router