const is = {}
is.nan = (num) => Number.isNaN(num) ? true : false
is.num = (num) => typeof num == "number" ? true : false
is.str = (str) => typeof str == "string" ? true : false
is.bool = (bool) => typeof bool == "boolean" ? true : false
is.undef = (undef) => typeof undef == "undefined" ? true : false
is.def = (def) => !is.undef(def)
is.arr = (arr) => Array.isArray(arr) ? true : false
is.obj = (obj) => typeof obj ? is.arr(obj) ? false : true : false
is.fun = (fun) => typeof fun == "function" ? true : false
is.truthy = (truthy) => truthy ? true : false
is.falsy = (falsy) => !is.truthy(falsy)
console.log(is.def("fg"))