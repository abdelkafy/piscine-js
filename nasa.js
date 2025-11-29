function nasa(num){
if (num==1){
 return "1"
}
if  (num%3===0 &&num%5===0){
    return nasa(num-1)+" NASA"
}else if(num%5===0){
    return nasa(num-1)+" SA"
}else if (num%3==0){
 return nasa(num-1)+" NA"
}else {
    return nasa(num-1)+(" "+num)
}
}
console.log(nasa(15));
