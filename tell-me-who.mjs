import { readdir } from 'node:fs/promises'
const fileName =  process.argv[2]
let counter =1
try{
    const files = await readdir(fileName) 
     let arr = []
     for (let i =0 ; i < files.length ; i++){
        let res = files[i].slice(0,-5)
        arr.push(res.split('_').reverse())
        
     }
     arr.sort()
     let result = ''
     for (let i =0 ; i < arr.length ; i++){
        result += `${counter++}. ${arr[i][0]} ${arr[i][1]}`
        if (i != arr.length-1){
            result+= '\n'
        }
     }
     console.log(result);
     
     
}catch(error){
    throw error
}