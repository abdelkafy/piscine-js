function ionOut(iostr) {
    let arr1 = []
    let reg = /\w*(?<=t)ion\w*/
    while (iostr.match(reg)) {
        console.log(iostr.match(reg)[0]);
        arr1.push((iostr.match(reg)[0]).replace(/ion/, ""))
        let index1 = iostr.match(reg)["index"]
        iostr = iostr.slice(index1 + 1 +(iostr.match(reg)[0]).length)
    }
    return arr1
}
