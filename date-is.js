function isValid(date) {
    if (date && date != null && typeof date != "string") {
        return !isNaN(new Date(date).getTime())
    }
    return false
}


function isAfter(date1, dat2) {
    if (isValid(date1) && isValid(dat2)) {
        return date1 > dat2
    }
    return false
}
function isBefore(date1, dat2) {
    if (isValid(date1) && isValid(dat2)) {

        return !isAfter(date1, dat2)
    }
    return false
}
function isFuture(date) {
    let now=new Date
    if (isValid(date)) {
        return date >now.now() 
    }
    return false
}
function isPast(date) {
    if (isValid(date)) {
        return !isFuture(date)

    }
    return false
}