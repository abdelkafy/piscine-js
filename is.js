is.nan = (num) => isNaN(num) ? true : false
is.num = (num) => typeof num == "number" ? true : false
is.str = (str) => typeof str == "string" ? true : false
is.bool = (bool) => typeof bool == "boolean" ? true : false
is.undef = (undef) => typeof undef == "undefined" ? true : false
is.def = (def) => !undef(def)
is.arr = (arr) => Array.isArray(arr) ? true : false
is.obj = (obj) => typeof obj ? true : false
is.fun = (fun) => typeof fun == "function" ? true : false
is.truthy = (truthy) => truthy ? true : false
is.falsy = (falsy) => !truthy(falsy)