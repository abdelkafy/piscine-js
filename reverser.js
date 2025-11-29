function reverse(elem){
    let newae =[]
    for (let i=elem.length-1;i>=0;i--){
        newae.push(elem[i])
    }
    return typeof elem=="string"? newae.join(""):newae
}