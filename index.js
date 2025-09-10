const { log } = require('console')
const http = require('http')
const { json } = require('stream/consumers')

const server = http.createServer((req,res)=>{
    const {url,method} = req
    console.log(url)
    if (method === 'GET' && url == '/users')
        res.end(JSON.stringify({hello : "Sucess"}))
})

server.listen(500,()=>{
 console.log("Server is running ")
})
