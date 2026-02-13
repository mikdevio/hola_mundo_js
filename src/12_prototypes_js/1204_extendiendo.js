Object.prototype.isEqual = function (obj){
    //...
}

let x = {};
x.isEqual({a:1})

// NO EXTENDER METODOS EN PROTOTIPOS QUE YA TIENEN
// FUNCIONES CONSTRUCTURAS POR DEFECTO. ARRAY, BOOLEAN, NUMBER, ETC.