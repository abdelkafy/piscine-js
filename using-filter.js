function filterShortStateName(){
    return arr.filter((elem)=>elem.length<7)
}
function filterStartVowel(){
    return arr.filter((elem)=>/^[aeiou]/i.test(elem))
}
function filter5Vowels(){
    arr.filter((elem)=>/^[aeiou]{5}/i.test(elem))
}
function filter1DistinctVowel(){
    return arr.filter((elem)=>/^[^eoui]+[a][^eoui]+$/i.test(elem) || /^[^aoui]+[e][^aoui]+$/i.test(elem) || /^[^aeui]+[o][^eaui]+$/i.test(elem) ||/^[^eoai]+[u][^eoai]+$/i.test(elem)||/^[^eoua]+[i][^eoua]+$/i.test(elem))
}