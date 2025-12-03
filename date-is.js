function isValid(date){
    if (date && date !=null){
        return date.getTime()!=NaN
    }
    return false
}