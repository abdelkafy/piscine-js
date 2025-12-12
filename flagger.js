function flags(obj){
    let newObj={alias: { h: 'help' }, description: ''}
    for (const key in obj) {
        const element = obj[key];
        if (key=="help") {
        if (obj[element[0]]) {
            newObj["description"]='-'+element[0][0]+', --'+element[0]+": "+obj[element[0]] 
        }    
        }
        if (!newObj['alias']) {
            newObj['alias']={}
        }
        newObj['alias'][key[0]]=key
    }
    return newObj
}
console.log(flags({
  multiply: 'multiply the values',
  divide: 'divides the values',
  help: ['divide']
}));
console.log(flags({}));
