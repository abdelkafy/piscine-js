function sums(num){
    let result =[]
    for (let i=1;i<=num;i++){
        let subresult=sums(i)
        if (subresult.length>0){
            result.push(subresult)
        }
    }
    return result
}
sums(3)