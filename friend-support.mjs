import {createServer}from "http"
import {readFile}from "fs/promises"

createServer(async(r,w)=>{
    w.setHeader("Content-type","application/json")
    try{
        r.end(await readFile("guests"+r.url.slice(1)+".json"))
    }catch(err){
        let     variable=err.code==="ENONT"?"guest not found":"server failed"
        w.end(JSON.stringify({error:variable}))
        
    }
}).listen(5000)