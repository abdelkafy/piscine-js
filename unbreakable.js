function split(str, splitter) {
    let arr = []
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (splitter==""){
         arr.push(str[i])
         continue
        }
      
        if (str.slice(i,i+splitter.length) == splitter) {
            arr.push(str.slice(count, i))
            count = i +splitter.length
            
          i=i+splitter.length-1
          
        }
        if (i == str.length - 1){
                arr.push(str.slice(count,str.length))
        }
    }
    return str.length==0?['']:arr
}
function join(arr, joiner) {
    let str = ""
    for (let i = 0; i < arr.length; i++) {
        if (i==0){
            str+=arr[i]
            continue
        }
        str = str + joiner + arr[i]
    }
    return str
}

