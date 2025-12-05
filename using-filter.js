function filterShortStateName(arr){
    return arr.filter((elem)=>elem.length<7)
}
function filterStartVowel(arr){
    return arr.filter((elem)=>/^[aeiou]/i.test(elem))
}
function filter5Vowels(arr){
   return arr.filter((elem)=>elem.split(/[aeiou]/i).length>=6)
}
function filter1DistinctVowel(arr){
    return arr.filter((elem)=>/^[^eoui]+[a][^eoui]+$/i.test(elem) || /^[^aoui]+[e][^aoui]+$/i.test(elem) || /^[^aeui]+[o][^eaui]+$/i.test(elem) ||/^[^eoai]+[u][^eoai]+$/i.test(elem)||/^[^eoua]+[i][^eoua]+$/i.test(elem))
}
function multiFilter(arr){
    return arr.filter((obj)=>obj.capital.length>=8 && /^[^aioue]/i.test(obj.name) && obj.tag.split(/[aioue]/i).length>=2 && obj.region!="South")
}