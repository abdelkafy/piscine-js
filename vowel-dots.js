const vowels =/[^aeiou]*[aeiou]/g
const rest =/[aeiou][^aeiou]*$/;
function vowelDots(str){
    let final =(str.match(vowels))
    let resty= (str.match(rest)).join('')
    return final? final.join(".")+"."+resty.slice(1,resty.length):str
}

