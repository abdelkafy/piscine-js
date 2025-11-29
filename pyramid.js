function pyramid(str, bar) {
    let result=""
    for (let i=1;i<=bar;i++){
        result+=' '.repeat((bar-i)*str.length)+str.repeat(i*2-1)+"\n"
    }
    return result.slice(0,-1)
}
