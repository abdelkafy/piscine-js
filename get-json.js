async function getJSON(path, params) {
    const searchParams = new URLSearchParams(params);
    const query = searchParams.toString()
    let url = path + "?" + query
    let result = await fetch(url)
    if (result.ok) {
        let body = await result.json()
        if (body.data) {
            return body.data
        }
        if (body.error) {
            throw new Error(body.error)
        }
    } else {
        throw new Error(result.statusText)
    }
}
