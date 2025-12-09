function mapKeys(obj, funct) {
    let newObj = {}
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        let newKey = funct(key, index, obj)
        newObj[newKey] = obj[key]
    }
    return newObj
}
function filterKeys(obj, funct) {
    let newObj = {}
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        if (funct(key, index, obj)) {
            newObj[newKey] = obj[key]
        }
    }
    return newObj
}
function reduceKeys(obj, funct, acc = 0) {
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        acc = funct(acc, key)
    }
    return acc
}