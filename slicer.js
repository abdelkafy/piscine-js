function slice(arr,firstIndex =0 ,secondIndex= arr.length){
    if (firstIndex<0){
        firstIndex=arr.length+firstIndex
    }
     if (secondIndex<0){
        secondIndex=arr.length+secondIndex
    }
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
console.log(slice('abcdef', -2));
