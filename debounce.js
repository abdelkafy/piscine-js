function debounce(func, timer = 1000) {
    let id
    return function (...args) {
        if (id) {
            clearTimeout(id)
        }
        id = setTimeout(() => {
            func(...args)
        }, timer)
    }
}
function opDebounce(func, timer = 1000, leading) {
    if (!leading) {
        return function () {
            debounce(func, timer)
            return
        }
    }
    let id
    return function (...args) {
        if (id) {
            clearTimeout(id)
            id = setTimeout(() => { id = null }, timer)
            return
        }
        func(...args)
        id = setTimeout(() => { id = null }, timer)
    }
}