function defaultCurry(obj1) {
    return function curying(obj2) {
        let newObj = {}
        for (const key in obj1) {
            const element = obj1[key];
            if (obj2[key] === undefined) {
                newObj[key] = element
                console.log(
                    'fff'
                );
                
            } else {
                newObj[key] = obj2[key]
            }
        }
        for (const key in obj2) {
            const element = obj2[key];
            if (newObj[key] == undefined) {
                newObj[key] = element
            }
        }
        return newObj
    }
}
function mapCurry(func) {
    return function (obj) {
        let newObj = {}
        let keys = Object.keys(obj)
        for (let index = 0; index < keys.length; index++) {
            const key = keys[index];
            let arr = [key, obj[key]]
            let newKey = func(arr)
            newObj[newKey[0]] = newKey[1]
        }
        return newObj
    }
}
console.log(defaultCurry({ http: 403 })({}));
