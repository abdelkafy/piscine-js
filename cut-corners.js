function round(num) {
     if (Number.isInteger(num)){
        return num
    }
    let checker = getInteger(num)
    let comp = num - (checker)
    if (comp<0){
        comp=-comp
    }
    return comp >= 0.5 ? num > 0 ? checker + 1 : checker - 1 : checker;
}
function ceil(num) {
    if (Number.isInteger(num)){
        return num
    }
    return getInteger(num) > 0 ? getInteger(num) + 1 : getInteger(num)
}
function floor(num) {
     if (Number.isInteger(num)){
        return num
    }
    return getInteger(num) < 0 ? getInteger(num) - 1 : getInteger(num)
}
function trunc(num) {
    return num>0? getInteger(num):-getInteger(-num).number;
}
function getInteger(num){
    let intinfo={}
    let newarr =[]
    while (num>1){
        let test=num
        let index =0
        while (test>=10){
            test/=10
            index++
        }
        newarr.push(getsequence(test))
        num=num-(getsequence(test)*(10**index))
    }

    let finalnum=0
    while (newarr.length>0){
        finalnum=finalnum*10+newarr[0]
       
        newarr.shift(newarr)
    }

    intinfo.number=finalnum
    intinfo.float=num
   
    return intinfo
    
}
function getsequence(num){
 for (let i=0;i<10;i++){
    if (num>=i && num<i+1){
        return i
    }
 }
}

