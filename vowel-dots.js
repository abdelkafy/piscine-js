function vowelDots(str){
    let vowels =/[^aeiou]+[aeiou]/g
    return (str.match(reg)).join(".")+"."
}


