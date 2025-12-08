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
function omit(obj, str) {
    let newObj = {}
    let keys = Object.keys(obj)
    for (let i = 0; i < keys.length; i++) {
        if (typeof str == "string") {
            if (!(keys[i] == str)) {
                newObj[keys[i]] = obj[keys[i]]
            }
        } else {
            if (!str.includes(keys[i])) {
                newObj[keys[i]] = obj[keys[i]]
            }
        }
    }
    return newObj
}
