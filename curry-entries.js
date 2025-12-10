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
    return function (obj, acc) {
        let keys = Object.keys(obj)
        if (acc === undefined) {
            acc = [keys[0], obj[keys[0]]]
            keys.splice(0, 1)
        }
        for (let index = 0; index < keys.length; index++) {
            const key = keys[index];
            let arr = [key, obj[key]]
            acc = funct(acc, arr, obj)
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
           
            
            if (funct(arr,obj)) {
                newObj[key] = obj[key]
            }
        }
        return newObj
    }
}
function reduceScore(obj, acc) {
    let keys = Object.keys(obj)
    if (acc === undefined) {
        acc = reduceCurry(((acc, [key, value]) => {
            if (key === "pilotingScore" || key === "shootingScore") {
                return acc + value
            }
        }))(obj[keys[0]], 0)
    }
    for (let keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        const element = keys[keyIndex];
        acc = reduceCurry((acc, [k, v], obj) => { if ((k === "pilotingScore" || k === "shootingScore") && (obj["isForceUser"] === true)) { return v + acc } else { return acc } })(obj[keys[keyIndex]], acc)
        

    }
    return acc
}
function filterForce(obj){
     let keys = Object.keys(obj)
     let newObj={}
    for (let keyIndex = 0; keyIndex < keys.length; keyIndex++) {
        const element = keys[keyIndex];
        let filterRes=filterCurry(([k, v], obj) => { return ((obj["isForceUser"] === true)&& obj["shootingScore"]>=80)})(obj[element])
       if (filterRes["shootingScore"]!==undefined) {
        newObj[keys[keyIndex]]=filterRes
       }
        
    }
    return newObj
}
function mapAverage(obj){
    return mapCurry(([k, v]) => { v["averageScore"]=(v["shootingScore"]+v["pilotingScore"])/2;
        return [k,v]})(obj)
}
// prettier-ignore
// const personnel = {
//     lukeSkywalker: { id: 5, pilotingScore: 98, shootingScore: 56, isForceUser: true },
//     sabineWren: { id: 82, pilotingScore: 73, shootingScore: 99, isForceUser: false },
//     zebOrellios: { id: 22, pilotingScore: 20, shootingScore: 59, isForceUser: false },
//     ezraBridger: { id: 15, pilotingScore: 43, shootingScore: 67, isForceUser: true },
//     calebDume: { id: 11, pilotingScore: 71, shootingScore: 85, isForceUser: true },
// }
// console.log(filterForce(personnel))
