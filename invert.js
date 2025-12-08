function invert(obj) {
    let keys = Object.keys(obj)
    let values = Object.values(obj)
    let objects = {}
    for (let index = 0; index < obj.length; index++) {
        objects[values[index]] = keys[index]
    }
    return objects
}