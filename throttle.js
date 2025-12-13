function throttle(func,timer){
    let id
    return function(...args){
        if (!id) {
            func(...args)
            id=setTimeout(()=>{
                id=null
            },timer)
        }
    }
}