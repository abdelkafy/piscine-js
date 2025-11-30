function vowelDots(str){
    reg =/[^aeiou]+[aeiou]/g
    return (str.match(reg)).join(".")+"."
}


