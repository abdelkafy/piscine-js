async function  getJSON(path, params) {
    const searchParams = new URLSearchParams(params);
    const query = searchParams.toString()
    let url = path+"?"+query
    let result = await fetch(url)

    
    if (result.ok) {
        let body = await result.json()



if (body.data) {
    console.log(body.data);
    
    return body.data
}
console.log(body.error);

     return body.error
    }else{
      
        
        throw new Error(result.statusText)
    }
}
