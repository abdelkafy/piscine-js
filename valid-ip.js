function findIP(str) {
    let ipreg = /([0-9]?[0-9]?[0-9]?\.){3}([0-9]?[0-9]?[0-9]?)(:\d{0,5})?/g
    let ips = str.match(ipreg)
    let result = []
    if (!ips) {
        return []
    }
    for (let index = 0; index < ips.length; index++) {
        let host = ips[index].split(".")
        let valid = true
        for (let i = 0; i < host.length - 1; i++) {
            if (host[i] == "") {
                valid = false
                break
            }
            if (host[i][0] == "0" && host[i].length > 1) {


                valid = false
                break
            }
            if (!(+host[i] >= 0 && +host[i] <= 255)) {
                valid = false
                break
            }

        }
        let last = host[host.length - 1]
        let splitedlast = last.split(":")
        console.log(splitedlast);

        if (splitedlast.length == 2) {
            if (!(+splitedlast[1] >= 0 && +splitedlast[1] <= 65535)) {


                valid = false
            }
            console.log(splitedlast[0])
            if (splitedlast[0][0] == "0" && splitedlast[0].length > 1) {


                valid = false

            }
            if (!(+splitedlast[0] >= 0 && +splitedlast[0] <= 255)) {


                valid = false
            }
        } else {
            if (splitedlast[0][0] == "0" && splitedlast[0].length > 1) {


                valid = false

            }
            if (!(+splitedlast[0] >= 0 && +splitedlast[0] <= 255)) {


                valid = false
            }
        }

        if (valid) {
            result.push(ips[index])
        }
    }
    return result
}
console.log(findIP('255.253.123.000:8000'));
