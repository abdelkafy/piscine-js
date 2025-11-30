const vowels =/(?<=[aeiou]).{0}/g
function vowelDots(str){
    return str.replace(vowels,".")
}

