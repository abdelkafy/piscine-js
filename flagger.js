function flags(obj) {
    let newObj = { alias: { h: 'help' }, description: '' }
    let flag=false
    for (const key in obj) {
        const element = obj[key];
        if (key === "help") {
            for (let index = 0; index < element.length; index++) {
                const ele = element[index];
                if (obj[ele]) {
                    if (index!==element.length-1) {
                        newObj["description"] += '-' + ele[0] + ', --' + ele + ": " + obj[ele]+'\n'     
                    }else{
                        newObj["description"] += '-' + ele[0] + ', --' + ele + ": " + obj[ele]     
                    }
                }
            }
        }
        if (!obj["help"]){
            flag=true
                        newObj["description"] += '-' + key[0] + ', --' + key + ": " + obj[key]+'\n'     
        }
        newObj['alias'][key[0]] = key
    }
    if (flag) {
        newObj.description= newObj.description.slice(0, newObj.description.length-1)
    }
    return newObj
}
// console.log(flags({
//     multiply: 'multiply the values',
//     divide: 'divides the values',
//     help: ['divide']
// }));
// console.log(flags({}));
// console.log(flags({
//       invert: 'inverts and object',
//       'convert-map': 'converts the object to an array',
//       assign: 'uses the function assign - assign to target object',
//     }));
