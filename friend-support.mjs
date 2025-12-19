import {createServer}from "http"
import {readFile}from "fs/promises"
import {join} from "path"
createServer(async(r,w)=>{
    w.setHeader("Content-Type", "application/json");
    try{
     w.end(await readFile(join("guests", r.url.slice(1) + ".json")));
    }catch(err){
        let variable=err.code==="ENOENT"?"guest not found":"server failed"
        let statusCode = err.code==="ENOENT"?404:500
        w.statusCode(statusCode)
        w.end(JSON.stringify({error:variable}))
    }
}).listen(5000, () => {
  console.log("Listening on port 5000")
});

