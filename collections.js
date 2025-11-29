function arrToSet(arr){
    return new Set(arr)
}
function arrToSrt(arr){
    return arr.Join("")
}
function setToArr(set){
    return [...set]
}
function setToStr(set){
    return (arrToSrt(setToArr(set)))
}
function strToArr(str){
    return str.split("")
}
function strToSet(str){
    return arrToSet(strToArr(str))
}
function mapToObj(map){
    return JSON.parse(JSON.stringify(map))
}
function objToArr(obj){
    return [...obj]
}
function objToMap(obj){
    return new Map(Object.entries(obj))
}
function arrToObj(arr){
    return Object.fromEntries(arr)
}
function strToObj(str){
    return arrToObj(strToArr(str))
}