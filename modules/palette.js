const { requireFieldsValidation } = require("../services/validation/object")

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
    throw TypeError(`the following properties are missing:${requiredFields.join(' ,')}`)
   }
}
modules.exports={createPalette}