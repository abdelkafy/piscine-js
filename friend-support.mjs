import {createServer}from "http"
import {readFile}from "fs/promises"
import {join} from "path"
createServer(async(r,w)=>{
    w.setHeader("Content-type","application/json")
    try{
        w.end(await readFile(join("guests"+r.url.slice(1)+".json")))
        w.statusCode(200)

    }catch(err){
        let variable=err.code==="ENOENT"?"guest not found":"server failed"
        let statusCode = err.code==="ENOENT"?404:500
        w.end(JSON.stringify({error:variable}))
        w.statusCode(statusCode)
    }
}).listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});