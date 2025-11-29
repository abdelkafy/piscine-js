function chunk(arr,chunkySize){
    let bigArr=[]
    for (let i=0;i<arr.length;i++){
        if (i!=0 && (i)%chunkySize==0){
            bigArr.push(arr.slice(i-chunkySize,chunkySize))
        }
         if (i==arr.length-1){
            bigArr.push(arr.slice(i-(i%chunkySize),arr.length))
        }
    }
    return bigArr
}
