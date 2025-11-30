const geturl=/http(s?):\/\/[^\/\s]+\.[^\/]+[^\s]+/g
const greedyquery=/http(s?):\/\/[^\/\s]+\.[^\/]+([^\s]+&){2}[^\s]+/g
const notSoGreedy=//
function getURL(str){
    return str.match(geturl)?str.match(geturl):[]
}
function greedyQuery(str){
    return str.match(greedyquery)?str.match(greedyquery):[]
}