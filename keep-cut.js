function cutFirst(str){
    return str.slice(2)
}
function cutLast(str){
    return str.slice(0,str.length-2)
}
function cutFirstLast(str){
    return str.slice(2,str.length-2)
}
function keepFirst(str){
    return str.slice(0,2)
}
function keepLast(str){
    return str.slice(str.length-2,str.length)
}
function keepFirstLast(str){
    if (str.length>2){
        return (keepFirst(str))+(keepLast(str))
    }
    return str.slice(0,1)+str.slice(1)
}


console.log(keepFirstLast('af'));
