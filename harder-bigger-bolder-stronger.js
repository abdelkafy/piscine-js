export {generateLetters}
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function generateLetters(){
    for (let index = 1; index <= 120; index++) {
        let elem= document.createElement('div')
        let aplhaIndex=Math.floor(Math.random()*26)
       let  randomAlphabet=alphabet[aplhaIndex]
       document.body.append(elem)
       elem.textContent=randomAlphabet
        elem.style.fontSize=(""+(10+index)+"px")
        if (index>40 && index<= 80){
            elem.style.fontWeight="400"
        }else if(index>80){
            elem.style.fontWeight="600"
        }else{
            elem.style.fontWeight="300"
        }
    }
}