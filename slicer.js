function slice(arr,firstIndex =0 ,secondIndex= arr.length){
    let newarr = [];
    let str ="";
    for (let index=firstIndex;index<secondIndex;index++){  
        if (typeof arr=="string"){
            str+=arr[index]
            continue
        }  
        newarr.push(arr[index])
    }
    
    return typeof arr=="string"?str:newarr;
}
