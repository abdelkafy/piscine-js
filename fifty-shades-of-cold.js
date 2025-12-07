export {generateClasses,generateColdShades,choseShade}
import { colors } from "./fifty-shades-of-cold.data.js";
function generateClasses(){
    let style=document.createElement("style")
    let fullContext =""
    for (let index = 0; index < colors.length; index++) {
        const element = colors[index];
        fullContext+=`.${element} {
            background: ${element};
        }
        `
    }
    style.textContent=fullContext
    document.head.append(style)
}
function generateColdShades(){
    for (let index = 0; index < colors.length; index++) {
        const element = colors[index];
        let reg=/aqua|blue|turquoise|green|cyan|navy|purple/
        if (reg.test(element)){
            let div =document.createElement("div")
            div.classList.add(element)
            div.textContent=element
            document.body.append(div)
        }
    }
}
function choseShade(color){
    let allElements=document.body
    for (let index = 0; index < allElements.children.length; index++) {  
        const element = allElements.children[index];
        const classe=element.classList[0]
        if (classe!=color){
            element.classList.replace(classe,color)
        }
    }
}