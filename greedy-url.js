const geturl=/http(s?):\/\/[^\s\/]+[^\s]+/g
//test   http(s?):\/\/[^\s\/]+[^\s]+
const greedyquery=/http(s?):\/\/[^\s]+\?([^\s]+&){2,}[^\s]+/g
const notsogreedy=/http(s?):\/\/[^\s]+\?([^\s&]+&){1,2}[^\s&]+(?=\s)/g

function getURL(str){
    return str.match(geturl)?str.match(geturl):[]
}
function greedyQuery(str){
    return str.match(greedyquery)?str.match(greedyquery):[]
}
function notSoGreedy(str){ 
    return str.match(notsogreedy)?str.match(notsogreedy):[]
}
