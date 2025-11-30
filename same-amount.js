function sameAmount(str, reg1, reg2) {
    let str1 = str
    let str2 = str
    let arr1 = []
    let arr2 = []
    while (str1.match(reg1)) {
        arr1.push(str1.match(reg1)[0])
        let index1 = str1.match(reg1)["index"]
        str1 = str1.slice(index1 + 1)
    }
    while (str2.match(reg2)) {
        arr2.push(str2.match(reg2)[0])
        let index2 = str2.match(reg2)["index"]
        str2 = str2.slice(index2 + 1)
    }


    return arr1 && arr2 ? arr1.length === arr2.length : false
}
