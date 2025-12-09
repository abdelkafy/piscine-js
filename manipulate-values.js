function mapValues(obj, funct) {
    let newobj = {}
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        newobj[keys[index]] = (funct(obj[keys[index]], index, obj))
    }
    return newobj
}
function filterValues(obj, funct) {
    let newobj = {}
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        if (funct(obj[keys[index]])) {
            newobj[keys[index]] = obj[keys[index]]
        }
    }
    return newobj
}
function reduceValues(obj, funct, acc = 0) {
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        acc = (funct(acc,obj[keys[index]], index, obj))
    }
    return acc
}
