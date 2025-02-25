const http= require('http')
const app=require('./app')

app.listen(8080,'127.0.0.1',()=>{
    console.log(`server is running on http://127.0.0.1:8080`)
})