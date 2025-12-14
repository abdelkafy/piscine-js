function interpolation({step,start,end,callback,duration}){
    let stepLength=(end-start)/step
    let currentStep=start
    let currentDuration=0
    let stepCount=step
    let id=setInterval(()=>{
        currentDuration+=(duration/step)
        callback([currentStep,currentDuration])
        currentStep+=stepLength
        stepCount--
        if (stepCount===0) {
            clearInterval(id)
        }
    },(duration/step))
}