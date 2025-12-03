function isValid(date){
    if (date && date !=null && typeof date!="string"){
        return !isNaN(new Date(date).getTime())
    }
    return false
}
