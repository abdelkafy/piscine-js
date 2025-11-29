function split(str,splitter){
    let arr =[]
    for (let i=0;i<str.length;i++){
        if (str[i]==splitter){
            arr.push(str[i])
        }
    }
    return join(arr,"")
}
function join(arr,joiner){
    let str=""
    for (let i=0;i<arr.length;i++){
        str=str+joiner+arr[i]
    } 
    return str  
}