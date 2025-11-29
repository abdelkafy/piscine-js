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
            if (i==str.length - 1){
                arr.push('')
            }
          i=i+splitter.length-1
          count+=splitter.length-1
         
            
        }
        if (i == str.length - 1){
          
          
                arr.push(str.slice(count,str.length))
            
        }
    }
    return arr
}
function join(arr, joiner) {
    let str = ""
    for (let i = 0; i < arr.length; i++) {
        str = str + joiner + arr[i]
    }
    return str
}

console.log(split('rrrr', 'rr'));
