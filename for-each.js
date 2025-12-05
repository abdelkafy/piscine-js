function forEach(arr,funct){    
    for (let index=0;index<arr.length;index++){
        funct(arr[index],index,arr)
    }
}