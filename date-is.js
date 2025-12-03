function isValid(date){
    if (date && date !=null){
        return !isNaN(new Date(date).getTime())
    }
    return false
}
