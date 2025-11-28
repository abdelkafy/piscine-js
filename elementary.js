function multiply(a,b){
    let res=0;
    while (b>0){
        res+=a
        b--
    }
    return res
}
function divide(a,b){
   let res=0
   while (a>b){
    a-=b
    res++
   }
   return res
}
function modulo(a,b){
    while (a>b){
    a-=b
   }
   return a
}