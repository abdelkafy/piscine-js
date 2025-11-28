function round(num) {
    let checker = getInteger(num)
    let comp = num - (checker)
    if (comp<0){
        comp=-comp
    }
    return comp >= 0.5 ? num > 0 ? checker + 1 : checker - 1 : checker;
}
function ceil(num) {
    return getInteger(num) < 0 ? getInteger(num) + 1 : getInteger(num)
}
function floor(num) {
    return getInteger(num) < 0 ? getInteger(num) - 1 : getInteger(num)
}
function trunc(num) {
    return getInteger(num)
}
function getInteger(num){
    let index =0
    let fin=false
    while (!fin){
        if (index<=num && index+1>num){
            return index
        }else if (index<=-num && index+1>-num){
            return -index
        }
        index ++
    }
}

