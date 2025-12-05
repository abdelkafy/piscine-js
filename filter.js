function filter(arr,func){
    let newarr=[]
    for (let index = 0; index < arr.length; index++) {
       if (func(arr[index],index,arr)){
        newarr.push(arr[index])
       }
    }
    return newarr
}
function reject(){
    
}