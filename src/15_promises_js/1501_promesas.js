console.log('Clase 1501 -> Promesas JS');

// ejecucion inmediata de promesa
let promise_1 = new Promise((resolve, reject) =>{
    resolve(42);
});
console.log(promise_1);

// Ejecucion con timeout de promesa
let promise_2 = new Promise((resolve, reject) => {
    setTimeout(() => resolve(42), 10000);
});
console.log(promise_2);

setTimeout(() => console.log(promise_2), 15000);

// Promesa con logica reject
let promise_3 = new Promise((resolve, reject) => {
    setTimeout(()=> reject('Loading error from promice 3'), 10000);
});

promise_3.then(
    valor => console.log(valor), 
    e => console.log('Error', e),
);

// Promise con logica resolve
let promise_4 = new Promise((resolve, reject) => {
    setTimeout(()=>resolve('Hello, from a promise 4'), 10000);
})

promise_4.then(
    valor=> console.log(valor), 
    msg => console.log("Message", msg),
);