function fusion(obj1, obj2) {
    let keys1 = Object.keys(obj1)
    let keys2 = Object.keys(obj2)
    for (let index1 = 0; index1 < keys1.length; index1++) {
        for (let index2 = 0; index2 < keys2.length; index2++) {
            const element = keys2[index2];
            
            if (obj1[element]===undefined){
                obj1[element]=obj2[element]
                continue
            }
            if (element === keys1[index1]) {
                if (Array.isArray(obj1[keys1[index1]]) && Array.isArray(obj2[element])) {
                    obj1[keys1[index1]] = [...obj1[keys1[index1]],...obj2[element]]
                } else if (typeof obj1[keys1[index1]] === "string" && typeof obj2[element] === "string") {
                    obj1[keys1[index1]] = obj1[keys1[index1]]+" "+obj2[element]
                } else if (typeof obj1[keys1[index1]] === "number" && typeof obj2[element] === "number") {
                    obj1[keys1[index1]] = obj1[keys1[index1]]+obj2[element]
                } else if (typeof obj1[keys1[index1]] === "object" && typeof obj2[element] === "object") {
                    obj1[keys1[index1]] = fusion(obj1[keys1[index1]], obj2[element])
                }else{
                    obj1[element]=obj2[element]
                }
            }
        }
    }
    return {...obj1}
}
