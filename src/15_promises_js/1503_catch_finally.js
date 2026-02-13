console.log('Clase 1503 -> Catch and finally promises JS');

let promise_1 = new Promise((res, rej) => {
    setTimeout(() => res(12), 10000);
});
console.log(promise_1);

let promise_2 = new Promise((res, rej) => {
    setTimeout(() => res(15), 10000);
});
console.log(promise_2);

promise_1.then(value_1 => {
    if(value_1 > 10) {
        console.log('This is the promise_1', value_1);
        return promise_2;
    }
}).then(value_2 => {
    console.log('This is the promise_2', value_2)
    return value_2;
})
.catch(e => console.log(e))
.finally(()=>console.log('Finally step sequence'));