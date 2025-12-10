function replica(targetObj,objects){
        for (const key in objects) {
            const element = objects[key];
            if (typeof element=="object"){
                replica(targetObj,element)
            }else{
                targetObj[key]=element
            }
        }
        return targetObj
}