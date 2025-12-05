function adder(arr,num=0){
    return arr.reduce(( acc,current)=> acc+current ,num)
}
function sumOrMul(arr,num=0){
    return arr.reduce((acc,current)=>current%2==0?acc*current:acc+current,num)
}
function funcExec(arr,num){
    return arr.reduce((acc,funct)=>funct(acc),num)
}