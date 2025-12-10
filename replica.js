function replica(targetObj, ...objects) {
    for (let index = 0; index < objects.length; index++) {
        const element = objects[index];
        for (const key in element) {
            const value = element[key];

            if (Object.prototype.toString.call(value) == '[object Object]' && Object.prototype.toString.call(targetObj[key]) == '[object Object]') {
               if (targetObj[key]!==undefined ) {
                replica(targetObj[key], value)
               }else{
                   replica(targetObj, value)
               }
            } else {
                
                targetObj[key] = value
            }
        }
    }
    return targetObj
}