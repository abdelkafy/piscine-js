function debounce(func, timer=1000) {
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