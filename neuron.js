function neuron(arr) {
    let result = {}
    for (let index = 0; index < arr.length; index++) {
        const element = arr[index];
        let splitted = element.split('- Response:')
        let orderPhase = splitted[0]
        let responsePhase = splitted[1]
        let question = ((orderPhase.split(':').slice(1)).join("")).trim()
        let questionKey = question.replaceAll(/\!|\?/g, "")
        questionKey =(questionKey.replaceAll(" ", "_")).toLowerCase()
        let orderType = (orderPhase.split(':')[0]).toLowerCase()
        let orderTypeKey=orderType.slice(0,orderType.length-1)
        if (result[orderType]) {
            if (result[orderType][questionKey]) {
                result[orderType][questionKey].responses.push(responsePhase.trim())
            } else {
                result[orderType][questionKey] = {}
            result[orderType][questionKey][orderTypeKey]=question
            result[orderType][questionKey]["responses"]=[]

                result[orderType][questionKey].responses.push(responsePhase.trim())

            }
        } else {
            result[orderType] = {}
            result[orderType][questionKey] = {}
            result[orderType][questionKey] = {}
            result[orderType][questionKey][orderTypeKey]=question
            result[orderType][questionKey]["responses"]=[]

            result[orderType][questionKey]["responses"].push(responsePhase.trim())
        }
    }
    return result
}