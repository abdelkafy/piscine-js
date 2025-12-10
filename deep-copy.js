function deepCopy(elem) {
    if (Array.isArray(elem)) {
        let copy = []
        for (let index = 0; index < elem.length; index++) {
            const element = elem[index];
            if (typeof element == '[object Object]' || Array.isArray(element)) {
                copy.push(deepCopy(element))
            } else {
                copy.push(element)
            }
        }
        return copy
    } else {
        let copy = {}
        for (const key in elem) {
            const element = elem[key];
            if (typeof element == '[object Object]' || Array.isArray(element)) {
                copy[key] = deepCopy(element)
            } else {
                copy[key] = element
            }
        }
        return copy 
    }
}
