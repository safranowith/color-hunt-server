require('dotenv').config()
const fs = require('fs')
const path = require('path')

const { DATA_BASE_PATH = 'C:/temp-db' } = process.env
function readAll(model) {
    try {
        if(typeof(model)!="string"){
            throw Error("model no string")
        }
        const filePath = path.join(DATA_BASE_PATH, `${model}.json`)
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath)
            const list = JSON.parse(data)
            if (Array.isArray(list)) {
                return list
            }
            else {
                throw Error('db corrupt')
            }
        }
        return []
    }
    catch (error) {
        throw error

    }

}
function getByCondition(model, condition) {
    try {
        if(typeof(model)!="string"){
            throw Error("model no string")
        }
        const collection = readAll(model)
        if (condition) {
            if (typeof(condition)!="object") {
                throw Error("condition is not object")
            }
            const responce = collection.filter(item => Object.entries(condition)
                .every(([key, value]) => item[key] && item[key] === value))
            return responce
        }
        else {
            return collection
        }
    }
    catch (error) {
        throw error

    }
}
module.exports = {
    readAll,
    getByCondition
}