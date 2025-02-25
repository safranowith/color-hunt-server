const { modelstate,requireFieldsValidation, requireTypeValidation }=require("../services/validation/object")
const {isHEXColor,isRGBColor}=require("../services/validation/color")
const { getByCondition } = require("../services/db/read")
const {addOne}=require('../services/db/write')
const {convertRGBtoHEX}= require('../services/convert')
const model ={
    name:'palette',
    fields:[
        {
            name:'id',
            require:{
                [modelState.INSERT]:false,
                [modelState.UPDATE]:true,
                [modelState.DELETE]:true

            },
            type:'string'
        },{
            name:'username',
            require:{
                [modelState.INSERT]:true,
                [modelState.UPDATE]:false,
                [modelState.DELETE]:false

            },
            type:'string'
        },{
            name:'colors',
            require:{
                [modelState.INSERT]:true,
                [modelState.UPDATE]:false,
                [modelState.DELETE]:false

            },
            type:(val)=>val instanceof Array
        }
    ]
}
function createPalette(palette){
   const requiredFields=requireFieldsValidation(palette,model)
   if(requiredFields instanceof Array){
    throw TypeError(`the following properties are missing:${requiredFields.join(', ')}`)
   }

const typevalidations=requireTypeValidation(pallette,model)
if(typevalidations instanceof Array){
    throw TypeError(`there following argiments are not in the correct type: ${typevalidations.join(', ')}`)
}
const {color}=pallette

if(color.length !== 4){
    throw Error(`the palette needs 4 colors but got ${color.length}`)
}
   const validColorType=colors.every(cl=>typeof cl === 'string' || (cl instanceof Array && cl.every(val=> isNaN(val)===false)))
   if(!validColorType){
      throw TypeError('not all colors  are from the correct type(string or array with numbers')
    } 
      const validcolors=color.every(cl=>typeof cl ==='string'? isHEXColor(cl):isRGBColor(cl))
    if(!validcolors){
        throw Error('the colors are not from real colors')
        const id=colors.reduce((id,cl)=>id+typeof cl ==='string' ? cl:convertRGBtoHEX(cl), '')
        const exist=getByCondition(model.name,{id})[0]
        if(!exist){
            pallete.id=id
            addOne(model.name,pallete)
            return palette
        }
    }
        
    
  }
}

}
module.exports={createPalette}