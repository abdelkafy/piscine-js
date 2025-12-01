const geturl=/http(s?):\/\/[^\s\/]+[^\s]+/g
//test   http(s?):\/\/[^\s\/]+[^\s]+
const greedyquery=/http(s?):\/\/[^\/\s]+\.[^\/]+([^\s]+&){2}[^\s]+/g
function getURL(str){
    return str.match(geturl)?str.match(geturl):[]
}
function greedyQuery(str){
    return str.match(greedyquery)?str.match(greedyquery):[]
}
function notSoGreedy(str){
    return str.match(greedyquery)?str.match(greedyquery):[]
}