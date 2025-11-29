function get(src,path){
    let key=(path.split("."))[0]
    let nest=(path.split("."))
    let nestpath =(nest.slice(1)).join(".")
    if ((path.split(".")).length>1){
        return get(src[key],nestpath)
    }
   
    return src[key]
}
