function retry(count, callback) {
    return async function (...args) {
        let errors = 0
        let index = 0
        while (count >= index) {
            try {
                return await callback(...args)
            } catch (error) {
                if (errors === count) {
                    throw error
                }
                errors++
            }
            index++
        }
    }
}
function timeout(delay, callback) {
    return async function (...args) {
        let result = new Promise((resolve) => { resolve(callback(...args)) })
        let rejected = new Promise((_, reject) => {
            setTimeout(() => {
                reject(new Error("timeout"))
            }, delay)
        })
        return Promise.race([result, rejected])
    }
}