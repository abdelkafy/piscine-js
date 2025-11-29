function pyramid(str,bar){
    let res=""
    let co=0
    let deep=bar
    while (deep>0){
        co++
        let flag=false
       for (let i=0;i<bar*2-deep;i++){
        if (i+1==deep){
            flag=true
        }
        if (flag){
            res+=str
        }else{
            res+=" "
        }
       }
       if (deep==1){
        return res
       }
       res+="\n"
        deep--
    }
}

