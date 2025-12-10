function defaultCurry(obj1) {
    return function curying(obj2) {
        let newObj = {}
        for (const key in obj1) {
            const element = obj1[key];
            if (obj2[key] === undefined) {
                newObj[key] = element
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
function reduceCurry(funct) {
    return function (obj,acc) {
        let keys = Object.keys(obj)
        if (acc === undefined) {
            acc = [keys[0], obj[keys[0]]]
            keys.splice(0, 1)
        }
        for (let index = 0; index < keys.length; index++) {
            const key = keys[index];
            let arr = [key, obj[key]]
            acc = funct(acc, arr)
        }
        return acc
    }
}
function filterCurry(funct) {
    return function (obj) {
        let newObj = {}
        let keys = Object.keys(obj)
        for (let index = 0; index < keys.length; index++) {
            const key = keys[index];
            let arr = [key, obj[key]]
            if (funct(arr)) {
                newObj[key] = obj[key]
            }
        }
        return newObj
    }
}
function reduceScore(obj,acc){
    let keys = Object.keys(obj)
    if (acc===undefined) {
        acc=reduceCurry(((acc,[key,value])=>{if (key==="pilotingScore" ||key==="shootingScore") {
            return acc+value
        }}))(obj[keys[0]],0)
    }
    for (let keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        const element = keys[keyIndex];
        acc=reduceCurry(((acc,[key,value])=>{if (key==="pilotingScore" ||key==="shootingScore") {
            return acc+value
        }}))(obj[keys[keyIndex]],0)
    }
}

