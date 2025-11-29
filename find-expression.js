function findExpression(num){
    if (num<0){
        return undefined
    }
    if (num==1){
        return "1"
    }
    if (num%2==0){
        let bytwo=findExpression(num/2)
        if (bytwo!=undefined){
            return bytwo+' '+mul2
        }
    }
    let byfour= findExpression(num-4)
    if (byfour!=undefined){
        return byfour+' '+add4
    }
    
   
}

