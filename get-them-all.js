export {getArchitects,getClassical,getActive,getBonannoPisano}
function getArchitects(){
    const all=document.getElementsByTagName('a')
    const notall=document.querySelectorAll('body > :not(a):not(script)')
    return [[...all],[...notall]]
}
function getClassical(){
    const all=document.getElementsByClassName('a.classical')
    const notall=document.querySelectorAll('a:not(.classical)')
    return [[...all],[...notall]]
}
function getActive(){
const all=document.getElementsByClassName('a.classical.active')
    const notall=document.querySelectorAll('a.classical:not(.active)')
    return [[...all],[...notall]]
}
function getBonannoPisano(){
    const bonano=document.getElementById("BonannoPisano")
    const notall=document.querySelectorAll('a.classical.active:not(#BonannoPisano)')
    return [bonano,[...notall]]
}