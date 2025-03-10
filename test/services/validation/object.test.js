const {
    requireFieldsValidation,
    requireTypeValidation,
    modelState
} =require('../../../services/validation/object')



const modelTest={
    name:'test',
    fields:[
        {name:'id',required:{
            [modelState.INSERT]:false,
            [modelState.UPdATE]:true,
            [modelState.UPdATE]:true
        },type:'string'},{
            name:'code',required:{
                [modelState.INSERT]:true,
                [modelState.UPdATE]:false,
                [modelState.DELETE]:false
            },type:'number'
        },{
            name:'name',required:{
                [modelState.INSERT]:true,
                [modelState.UPdATE]:false,
                [modelState.DELETE]:false
            },type:'string'
            ,
        },{
            name:'items',required:{
                [modelState.INSERT]:false,
                [modelState.UPdATE]:false,
                [modelState.DELETE]:false
            },type:(val)=>val instanceof Array
        }
    ]
}
describe('REQUIRE FIELD VALIDATION',()=>{
    it ('should return true when all required fields are present',()=>{
        const obj={code:7483,name:'test'}
        const response=requireFieldsValidation(obj,modelTest,modelState.INSERT)
        expect(response).toBeTruthy()
    })
    it ('should return true when all required fields are present',()=>{
        const obj={id:'test_id',name:'test'}
        const response=requireFieldsValidation(obj,modelTest,modelState.UPdATE)
        expect(response).toBeTruthy()
    })
    it ('should return an array of the required properties that are not present',()=>{
        const obj={name:'test_id',item:[],count:10}
        const response=requireFieldsValidation(obj,modelTest,modelState.INSERT)
        expect (response).toBeInstanceOf(Array)
        expect(response.length).toBe(2)
        expect(response).toContain('name')
        expect(response).toContain('code')

    })
    describe('ERRORS',()=>{
        it ('should throw error when obj is not an object',()=>{
            expect(()=>requireFieldsValidation('hello').toThrow('object must be of type object'))
            expect(()=>requireFieldsValidation(855).toThrow('object must be of type object'))
            expect(()=>requireFieldsValidation(true).toThrow('object must be of type object'))
            expect(()=>requireFieldsValidation(/[0-4]]{8}/).toThrow('object must be of type object'))
            expect(()=>requireFieldsValidation([4,6,5]).toThrow('object must be of type object'))
            expect(()=>requireFieldsValidation(()=>true).toThrow('object must be of type object'))


        })
        it( 'should throw error when model is undefind',()=>{
            expect(()=>requireFieldsValidation({id:96})).toThrow('model must be defined')
        })
        it( 'should throw error when model doesn\'t heve a fileds property',()=>{
            expect(()=>requireFieldsValidation({id:'p6'})).toThrow('model must be defined')
        })
        it( 'should throw error when model.fileds is not an array,or its item don\'t contain the name property',()=>{
            expect(()=>requireFieldsValidation({id:'3'},{name:'test',fields:558})).toThrow('model.fields field has to be an array of object with name attribute')
            expect(()=>requireFieldsValidation({id:'3'},{name:'test',fields:[7,8]})).toThrow('model.fields field has to be an array of object with name attribute')

            expect(()=>requireFieldsValidation({id:'3'},{name:'test',fields:[{id:1},{id:2}]})).toThrow('model.fields field has to be an array of object with name attribute')

        })
        it('should throw error when the status is not a string',()=>{
            expect(()=>requireFieldsValidation({id:6},{fields:[{name:'fieldName'}]},748)).toThrow('status must be a string')
            expect(()=>requireFieldsValidation({id:6},{fields:[{name:'fieldName'}]},[])).toThrow('status must be a string')
            expect(()=>requireFieldsValidation({id:6},{fields:[{name:'fieldName'}]},()=>true)).toThrow('status must be a string')
            expect(()=>requireFieldsValidation({id:6},{fields:[{name:'fieldName'}]},false)).toThrow('status must be a string')

        })
        it('should throw error when the status is not one of existing options',()=>{
            expect(()=>requireFieldsValidation({id:6},{fields:[{name:'fieldName'}]},'hello')).toThrow('status must be one of the existing options ')

        })
    })
})
describe('REQUIRED TYPE VALIDATION', () => {
    it('should return true when all the fields are from the required type', () => {
        const obj = { id: '111', code: 456, item: [4, 5, 6], count: 23 }
        const response = requireTypeValidation(obj, modelTest)
        expect(response).toBe(true)
    })

    it('should return true when numeric fields return true when the value is a numeric string', () => {
        const obj = { id: '111', code: '456', item: ['4', '5', '6'] ,count: '23'}
        const response = requireTypeValidation(obj, modelTest)
        expect(response).toBeTruthy()
   



    // it ('should return true when numeric field return true when the value is a numeric string',()=>{
    //     const obj={id:'test_id',item:[]}
    //     const response=requireTypeValidation(obj,modelTest)
    //     expect (response).toBeInstanceOf(Array)
    //     expect(response.length).toBe(2)
    //     expect(response).toContain('name')
    //     expect(response).toContain('code')

    })  
    it('should return an array of the properties that their type is not as required', () => {
                const obj = { name: 12, id: '111', code: 456, item: 'list', count: 'help' }
                const response = requireTypeValidation(obj, modelTest)
                expect(response).toBeInstanceOf(Array)
                expect(response.length).toBe(1)
                expect(response).toContain('name')
                // expect(response).toContain('item')
                // expect(response).toContain('count')
            })
describe('ERRORS',()=>{
    it ('should throw error when obj is not an object',()=>{
        expect(()=>requireTypeValidation('hello').toThrow('object must be of type object'))
        expect(()=>requireTypeValidation(855).toThrow('object must be of type object'))
        expect(()=>requireTypeValidation(true).toThrow('object must be of type object'))
        expect(()=>requireTypeValidation(/[0-4]{8}/).toThrow('object must be of type object'))
        expect(()=>requireTypeValidation([4,6,5]).toThrow('object must be of type object'))
        expect(()=>requireTypeValidation(()=>true).toThrow('object must be of type object'))


    })
    it( 'should throw error when model is undefind',()=>{
        expect(()=>requireTypeValidation({id:96})).toThrow('model must be defined')
    })
    it( 'should throw erroe when model doesn\'t heve a fileds property',()=>{
        expect(()=>requireTypeValidation({id:'p6'},{name:'test'})).toThrow('model must be defined')
    })
    it( 'should throw erroe when model.fileds is not an array,or its item don\'t contain the name property',()=>{
        expect(()=>requireTypeValidation({id:'3'},{name:'test',fields:558})).toThrow('model.fields field has to  be an array of object with name attribute')
        expect(()=>requireTypeValidation({id:'3'},{name:'test',fields:[7,8]})).toThrow('model.fields field has to  be an array of object with name attribute')

        expect(()=>requireTypeValidation({id:'3'},{name:'test',fields:[{id:1},{id:2}]})).toThrow('model.fields field has to  be an array of object with name attribute')

    })
    
})
})
