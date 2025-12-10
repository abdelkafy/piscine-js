function replica(targetObj,...objects){
        for (let index=0;index<  objects.length;index++) {
            const element = objects[index];
            for (const key in element) {
                const value = element[key];
                if (typeof value == '[object Object]' ){
                    
                    replica(targetObj,value)
                }else{
                    targetObj[key]=value
                } 
            }
        }
        return targetObj
}
console.log( replica(
      {},
      Object.freeze({ line: 'Replicants are like any other machine' }),
      Object.freeze({ author: 'Rich' })
    ));
console.log(replica({ con: console.log }, { reg: /hello/ }));
console.log(replica({ a: 2 }, { a: [4] }).a);
