const is = {}
is.nan = (num) => Number.isNaN(num) 
is.num = (num) => typeof num == "number" 
is.str = (str) => typeof str == "string" 
is.bool = (bool) => typeof bool == "boolean" 
is.undef = (undef) => typeof undef == "undefined" 
is.def = (def) => !is.undef(def)
is.arr = (arr) => Array.isArray(arr)
is.obj = (obj) => typeof obj =="object" ? obj==null?false : is.arr(obj) ? false : true : false
is.fun = (fun) => typeof fun == "function" 
is.falsy = (falsy) => !falsy
is.truthy = (truthy) => !is.falsy(truthy)
