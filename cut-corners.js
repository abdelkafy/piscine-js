function round(num) {
     if (Number.isInteger(num)){
        return num
    }
    let checker = getInteger(num)
    return checker.float >= 0.5 ? num > 0 ? checker.number + 1 : checker.number - 1 : checker.number;
}
function ceil(num) {
    if (Number.isInteger(num)){
        return num
    }
    return getInteger(num).Number > 0 ? getInteger(num).number + 1 : getInteger(num).number
}
function floor(num) {
     if (Number.isInteger(num)){
        return num
    }
    return getInteger(num).number < 0 ? getInteger(num).number - 1 : getInteger(num).number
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

