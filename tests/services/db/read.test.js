const { readAll,getByCondition } = require('../../../services/db/read')

const fs = require('fs')
const path = require('path')
 const model = 'test'
jest.mock('fs')
jest.mock('path')

describe('READ ALL', () => {

    afterEach(()=>{path.join.mockReturnValue(`/folder/${modelname}.json`),
    fs.readFileSync.mockReset()})
    it('should return an array of data from existing data base json file ', () => {
        
        path.join.mockReturnValue(`/folder/${model}.json`)
        fs.existsSync.mockReturnValue(true)
        fs.readFileSync.mockReturnValue(JSON.stringify([{ id: 2, value: 'test' }]))
        const responce = readAll(model)
        expect(responce).toEqual([{ id: 2, value: 'test' }])
        expect(path.join).toHaveBeenCalledWith('C:/temp-db', `${model}.json`)
        expect(fs.existsSync).toHaveBeenCalledWith(`/folder/${model}.json`)
        expect(fs.readFileSync).toHaveBeenCalledWith(`/folder/${model}.json`)
    })
    it('should return an empty array when db file does not exist ', () => {
        
         fs.existsSync.mockReturnValue(false)
         const responce = readAll(model)
         expect(responce).toEqual([])
    })

    describe('ERRORS', () => {
        it("should throw error when the data is not an array", () => {
           
            fs.readFileSync.mockReturnValue(JSON.stringify(['hf','hyf','yyy']))
            fs.existsSync.mockReturnValue(true)
            expect(()=>{ readAll(model)}).toThrow('db corrupt')
           
        //   const responce=  readAll(fs.writeFileSync(filePath,JSON.stringify("dhsjtj")))
        //   expect (responce).toEqual('db-corrupt')
          
        })
        it("should throw error when the data in the db file is corrupt json", () => {
           
        })
        it("should throw error when fs.readFileSync throws error", () => {
            fs.existsSync.mockReturnValue(true)
            path.extname.mockReturnValue('.js')
            fs.readFileSync.mockImplementation(()=>{throw Error('error from mock readFileSync')})
            expect(()=>readAll({folderPath:'folder', filename:'file.js'})).toThrow('error from mock readFileSync')
            
           

        })
        it("should throw error when path.join throws error", () => {
            path.join.mockImplementation(()=>{throw Error('path.join throw error')})
            expect(()=>{readAll(model)}).toThrow('path.join throw error')

        })
        it("should throw error when model is not a string", () => {

            expect(()=>{readAll(123)}).toThrow('the model is not String')
        })
    })
})

// describe ('GET BY CONDITION',()=>{
//     const datalist= [{x:6,y:2},{x:7,y:0},
//         {x:3,y:2},{x:8,y:0},{x:7},{y:2}

//     ]
//     it ( 'should return the object from data that correponds to the condition',()=>{
//         fs.existsSync.mockReturnValue(true)
//         fs.readFileSync.mockReturnValue(JSON.stringify(datalist))

//         const response =getByCondition('test',{x:7})
//         expect(response).toEqual([{x:7,y:0},{x:7}])
//     })
//     it ('should return all the data when condition is undefined' ,()=>{
//         const response = getByCondition(modelname)
//         expect(response).toEqual([{x:5,y:8},{x:7,y:9},{x:8,y:6},{x:5,y:9}])
//     })
//     it ('should return an empty array ,when no items corresponds to the condition' ,()=>{
//         const response = getByCondition(modelname,{x:4})
//         expect(response).toEqual([])
//     })
    
//     describe('ERRORS', ()=> {
//         it ('should  throw error,when readAll throws error',()=>{
//             expect(()=>{getByCondition(123)}).toThrow('readAll throw error')

//         })
//         it ('should  throw error,when the condition is not an object or undefined',() =>{

//             expect(()=>{getByCondition(123)}).toThrow('condition is not an Object')

//         })
//         it ('should  throw error,when model is not string',() =>{

//             expect(()=>{getByCondition(123)}).toThrow('path.join throw error')

//         })
        
        
//         })

// })