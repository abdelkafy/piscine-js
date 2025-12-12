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
console.log(neuron([
  'Questions: what is ounces? - Response: Ounce, unit of weight in the avoirdupois system',
  'Questions: what is ounces? - Response: equal to 1/16 pound (437 1/2 grains)',
  'Questions: what is Mud dauber - Response: Mud dauber is a name commonly applied to a number of wasps',
  'Orders: shutdown! - Response: Yes Sr!',
  'Orders: Quote something! - Response: Pursue what catches your heart, not what catches your eyes.'
]));
console.log(neuron(['Orders: shutdown please! - Response: no!']));
