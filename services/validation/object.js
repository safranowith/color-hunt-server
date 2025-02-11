const modelState={
    INSERT:'insert',
    UPdATE:'update',
    DELETE:'delete'
}

function validateModel(model){
    if(!(model.fields instanceof Array))
        return false
    return model.fields.every(field=>field.name && typeof field.name)
}


/*
the function gets an object to check if it contains all required fields for a creatain status
the function returns true , when the object is valid
the function return an arraay with the missing properties of the object. this case the object is not valid
*/

function requireFieldsValidation(obj,model,status=modelState.INSERT){
    if(!obj || ['number','string','boolean'].includes(typeof obj)||[Array,Function,RegExp,Boolean,String,Number].some(t=>obj instanceof t))
        throw TypeError()


   if(!model){
    throw TypeError('model must be defined')
   }
   if(!model.fields){
    throw TypeError('model fields must be defined')
   }
   if(!validateModel(model)){
    throw TypeError('model.fields field has to be an array of object with name attribute')
   }
   if(typeof status !== 'string'){
    throw TypeError('status must be a string')
   }
   if(!(Object.values(modelState).includes(status))){
    throw TypeError('status must be one of the exiting options')
   }
  
}
/*

the function gets an object to check that all properties  types are as required
the function returns true when the object is valid
the function return an arraay with the properties names of properties that are not from the required type


*/
function requireTypeValidation(obj,model){
    
}
module.exports={
    modelState,
    requireFieldsValidation,
    requireTypeValidation,
    validateModel
}