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
            newObj[key] = obj[key]
        }
    }
    return newObj
}
function reduceKeys(obj, funct, acc) {
    let keys = Object.keys(obj)
    if (acc===undefined){
        acc=keys[0]
        keys.splice(0,1)
    }
    for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        acc = funct(acc, key)
    }
    return acc
}
