require('dotenv').config()
const fs=require('fs')
const path=require('path')
const{ DATA_BASE_PATH}=process.env
function readAll(model){
    try{
      
       if(fs.existsSync(DATA_BASE_PATH)){
            const filePath=Path.join(DATA_BASE_PATH,`${model}.json`)
               if(fs.existsSync(filePath)){
                    const data=fs.readFileSync(filePath)
                    const list= JSON.parse(data)
                    if(Array.isArray(list)){
                        return list
                    }
                    else{
                        throw Error('db corrupt')
                    }
               }
               
           
    }
    else{
        return []
    }}
    catch(error){
        throw error

    }

}
function getByCondition(model, condition){

}
module.export={
    readAll,
    getByCondition
}