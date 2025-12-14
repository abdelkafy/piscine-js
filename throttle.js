function throttle(func, timer) {
    let id
    return function (...args) {
        if (!id) {
            func(...args)
            id = setTimeout(() => {
                id = null
            }, timer)
        }
    }
}
function opThrottle(func, timer, obj = {}) {
    let id
    let leadingFlag = false
    let trailingFlag = false
    let last
    let procces = false
    let leID
    return function (...args) {
        if (obj["trailing"] && obj["leading"]) {
            if (!leadingFlag) {
                leadingFlag = true
                leID = setTimeout(() => {
                    if (last) {
                        func(...last)
                        last = null
                        leadingFlag = true
                        leID = setTimeout(() => { leadingFlag = false }, timer)
                    }
                }, timer)
                func(...args)
                return
            }
            last = args
        } else if (obj["leading"]) {
            if (!leadingFlag) {
                leadingFlag = true
                setTimeout(() => {
                    leadingFlag = false
                }, timer)
                func(...args)
            }
        } else if (obj["trailing"]) {
            if (!id) {
                id = setTimeout(() => {
                    func(...last)
                    id = null
                }, timer)
            }
            last = args
        } else {
            return throttle(func, timer)
        }

    }
}