function slice(arr,firstIndex =0 ,secondIndex= arr.length){
    let newarr = [];
    for (let index=firstIndex;index<secondIndex;index++){
        newarr.push(arr[index])
    }
    return newarr
}
