function mapEntries(obj, funct) {
    let newObj = {}
    let keys = Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        const key = keys[index];
        let arr = [key, obj[key]]
        let newKey = funct(arr)
        newObj[newKey[0]] = newKey[1]
    }
    return newObj
}
function filterEntries(obj, funct) {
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
function reduceEntries(obj, funct, acc) {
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

function totalCalories(obj){
    const func = (acc,all)=>{
       return +(acc+(nutritionDB[all[0]]["calories"]*all[1])/100).toFixed(1) 
    }
    return reduceEntries(obj,func,0)
}


function lowCarbs(obj){
     const func = (all)=>{
       return ( nutritionDB[all[0]]["carbs"]*all[1]/100 )<50
    }
    return filterEntries(obj,func,0)
}


function cartTotal(obj){
    let newObj={}
    let keys=Object.keys(obj)
    for (let index = 0; index < keys.length; index++) {
        const element = keys[index];
        const func = (all)=>{
          return ([all[0],+(all[1]*obj[element]/100).toFixed(3)])
       }  
       newObj[element]= mapEntries(nutritionDB[element],func)
    }
    return newObj
}


