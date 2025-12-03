function isValid(date){
    if (date && date !=null){
        return !isNaN(date.getTime())
    }
    return false
}
console.log((new Date('')).getTime());
console.log(isValid(new Date('')));
