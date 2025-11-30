const vowels =/(?<=[AEIOUaeiou]).{0}/g
function vowelDots(str){
    return str.replace(vowels,".")
}
