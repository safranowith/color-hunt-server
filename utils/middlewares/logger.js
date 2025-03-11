const { writeToLog } = require("../../services/logger")

 const startLogger=(reg,_,next)=>{
    const logger={
        status:'start',
        data:new Date().toISOString(),
        method:reg.method,
        url:reg.url

    }
    writeToLog(logger)
    next()
 }
 const endLogger=(reg,res)=>{
    const logger={
        status:'end',
        date:new date().toISOString(),
        method:reg.method,
        url:reg.url,
        statuscode:res.statusCode,
        content:res.locals['responce-content']

    }
    writeToLog(logger)

 }
 module.exports={startLogger,endLogger}