function arrToSet(arr){
    return new Set(arr)
}
function arrToStr(arr){
    return arr.join("")
}
function setToArr(set){
    return [...set]
}
function setToStr(set){
    return (arrToStr(setToArr(set)))
}
function strToArr(str){
    return str.split("")
}
function strToSet(str){
    return arrToSet(strToArr(str))
}
function mapToObj(map){
    return Object.fromEntries(map)
}
function objToArr(obj){
    return Object.values(obj)
}
function objToMap(obj){
    return new Map(Object.entries(obj))
}
function arrToObj(arr){
    return {...arr}
}
function strToObj(str){
    return arrToObj(strToArr(str))
}
function superTypeOf(typed){
    let type = (Object.prototype.toString.call(typed).split(" "))[1]
    let result=(type.slice(0,type.length-1))
    return result=='Null' || result=='Undefined' ? result.toLowerCase() : result;
}
