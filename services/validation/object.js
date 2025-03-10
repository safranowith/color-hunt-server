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
        throw TypeError('object must be of type object')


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
    throw TypeError('status must be one of the existing options ')
   }
   
   const key = Object.keys(obj)
   fieldsFilter = modelTest.fields.filter(o => key.includes(o.name))
   if (fieldsFilter.every(o => o.required[status] == true)) {
       // console.log("111111111")

       return true
   }
   else {
       fieldsFilter = modelTest.fields.filter(o => o.required[status] == true)

       return (fieldsFilter.map(o => o.name))
}}
/*

the function gets an object to check that all properties  types are as required
the function returns true when the object is valid
the function return an arraay with the properties names of properties that are not from the required type


*/
function requireTypeValidation(obj,model){
    if (!obj || ['string', 'number', 'boolean'].includes(typeof obj) || [Array, Number, Function, String, RegExp, Boolean].some(t => obj instanceof t)) {
        throw TypeError('object must be of type object')
    }
    if (!model) {
        throw TypeError('model must be defined')
    }
    if (!model.fields) {
        throw TypeError('model must be defined')

    }

    if (!Array.isArray(model.fields) || !model.fields.every(n => n.name))
        throw TypeError('model.fields field has to  be an array of object with name attribute')
    
    const typeOfValiditions = model.fields.filter(({ type }) => typeof type === 'string')
    const functionValidations = model.fields.filter(({ type }) => type instanceof Function)

    const typeErrors = typeOfValiditions.filter(({ name, type }) => obj[name] && typeof obj[name] !== type)
    const functionErrors = functionValidations.filter(({ name, type }) => obj[name] && type(obj[name]) === false)
    const response = [...typeErrors, ...functionErrors].map(({ name }) => name)
    return response.length ? response : true
}

    // const keys = Object.keys(obj)
    // const objVal = Object.values(obj)
    //     if (obj.every(o=>model.fields[o.key])) {
    //         console.log('ok');
    //         return true;
    //    }
    //    else {
    //        console.log("not ok");
    //        return false;
    // console.log(obj["id"]);
    // console.log(keys)
    // console.log(modelTest.fields["name"]);


    // console.log(obj.every(o => (modelTest.fields["name"].includes(o) && (typeof obj[o.name] == o.type),
    //  console.log(obj[o.name],o.type,keys.includes(o.name),typeof obj[o.name],typeof obj[o.name] === o.type))));

    // console.log(modelTest.fields.every(o => (keys.includes(o.name) && (typeof obj[o.name] == o.type),
    // console.log(obj[o.name], o.type, keys.includes(o.name), typeof obj[o.name], typeof obj[o.name] === o.type))));
    // modelTest.fields.every(o => (keys.includes(o.name) && (typeof obj["o.name"] === o.type)), console.log(obj["o.name"]))

module.exports={
    modelState,
    requireFieldsValidation,
    requireTypeValidation,
    validateModel
}
const modelTest = {
    name: 'test',
    fields: [
        {
            name: 'id', required: {
                [modelState.INSERT]: false,
                [modelState.UPDATE]: true,
                [modelState.DELETE]: true
            }, type: 'string'
        }, {
            name: 'code', required: {
                [modelState.INSERT]: true,
                [modelState.UPDATE]: false,
                [modelState.DELETE]: false
            }, type: (val) => typeof val === 'number' || (typeof val === 'string' && !isNaN(val)) || val instanceof Number
        }, {
            name: 'name', required: {
                [modelState.INSERT]: true,
                [modelState.UPDATE]: false,
                [modelState.DELETE]: false
            }, type: 'string'
        }, {
            name: 'item', required: {
                [modelState.INSERT]: false,
                [modelState.UPDATE]: false,
                [modelState.DELETE]: false
            }, type: (val) => val instanceof Array
        }
    ]
}