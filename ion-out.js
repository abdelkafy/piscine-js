function ionOut(iostr) {
    let arr1 = []
    let reg = /(?<=t)ion/
    while (iostr.match(reg)) {
        arr1.push((iostr.match(reg)[0]).replace(/ion/, ""))
        let index1 = iostr.match(reg)["index"]
        iostr = iostr.slice(index1 + 4)
    }
    return arr1
}