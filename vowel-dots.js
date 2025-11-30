const vowels =/[^aeiou]*[aeiou]/g
function vowelDots(str){
    return (str.match(vowels))?str.match(vowels).join(".")+".":str
}
