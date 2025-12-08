function pick(obj, str) {
    let newObj = {}
    for (let key in obj) {
        if (typeof str == "string") {
            if (key == str) {
                newObj[key] = obj[key]
            }
        } else {
            if (str.includes(key)) {
                newObj[key] = obj[key]
            }
        }
    }
    return newObj
}
function omit(obj,str){
     let newObj = {}
    for (let key in obj) {
        if (typeof str == "string") {
            if (!(key == str)) {
                newObj[key] = obj[key]
            }
        } else {
            if (!str.includes(key)) {
                newObj[key] = obj[key]
            }
        }
    }
    return newObj
}
