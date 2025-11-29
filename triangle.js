function triangle(str,deep){
    let res=""
    let co=0
    while (deep>0){
        co++
       for (let i=0;i<co;i++){
        res+=str
       }
       if (deep==1){
        return res
       }
       res+="\n"
        deep--
    }
}

