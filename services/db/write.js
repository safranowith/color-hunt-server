require ('dotenv').config()
const fs=require('fs')
const path=require('path')
const {readAll}=require('./read')
const { execSync } = require('child_process')
const { Module } = require('module')
const {DATA_BASE_PATH='C:/temp-db'}=process.env
function  addOne(model,item){
try{
    if(typeof(model)!="string"){
        throw Error("model no string")
    }
    const data =readAll(model)
    if (!item) {
        throw Error('item is undefined')
    }
    
    data.push(item)
    if(!fs.existsSync(DATA_BASE_PATH)){
             fs.mkdirSync(DATA_BASE_PATH,{recursive:true})

    }
    const filePath=path.join(DATA_BASE_PATH,`${model}.json`)
    fs.writeFileSync(filePath,JSON.stringify(data))
}
catch(error){
    throw error
}}
module.exports={addOne}