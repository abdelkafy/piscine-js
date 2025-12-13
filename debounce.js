function debounce(func, timer) {
    let id
    return function (...args) {
        clearTimeout(id)
        id = setTimeout(() => {
            func(args)
        }, timer)
    }
}