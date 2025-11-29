function nasa(num){
if (num%3===0){
    return "NA"
}else if(num%5===0){
    return "SA"
}else if (num%3===0 &&num%5===0){
 return "NASA"
}
    let res=""
    for (let i=1;i<num;i++){
        res=res+(""+i)+" "
    }
    res+=(""+num)
    return res

}