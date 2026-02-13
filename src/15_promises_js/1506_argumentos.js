console.log("1506 Promesas como funciones con parametros.");

// Funcion que resive un parametro y devuele una promesa
let promise_1 = (user) => new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, user);
});

// Funcion que usa el resultado de la pimera promesa
let promesa_2 = (user) => new Promise((res, rej) => {
    res(user + ' => promesa_2');
});

// Ejecutando promese_1 y agregando logia para promise_2
promise_1("Mikdevio user")
.then(user => promesa_2('promesa_1 => ' + user))
.then(user => console.log(user));