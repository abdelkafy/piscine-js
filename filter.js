function filter(arr,func){
    let newarr=[]
    for (let index = 0; index < arr.length; index++) {
       if (func(arr[index],index,arr)){
        newarr.push(arr[index])
       }
    }
    return newarr
}
function reject(arr,func){
    let newarr=[]
    for (let index = 0; index < arr.length; index++) {
       if (!func(arr[index],index,arr)){
        newarr.push(arr[index])
       }
    }
    return newarr
}
function partition(arr,func){
     let thrutyarr=[]
     let falsyarr=[]
    for (let index = 0; index < arr.length; index++) {
       if (!func(arr[index],index,arr)){
        falsyarr.push(arr[index])
       }else{
        thrutyarr.push(arr[index])
       }
    }
    let result =[]
    result.push(thrutyarr)
    result.push(falsyarr)
    return result
}