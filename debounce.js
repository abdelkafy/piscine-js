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
    let id
    return function (...args) {
        if (id) {
            clearTimeout(id)
        }
        if (!leading) {
            id = setTimeout(() => {
                func(...args)
            }, timer)
        } else {
            if (id) {
                clearTimeout(id)
            } else {
                func(...args)
            }
        }
    }
}