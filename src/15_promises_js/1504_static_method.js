console.log('Clase 1504 -> Static methods Promises');

let promise_1 = new Promise((res, rej) => {
    res(8);
});

let promise_2 = new Promise((res, rej) => {
    res(15);
});

promise_1.then(value_1 => {
    if(value_1 > 10) {
        console.log('This is the promise_1', value_1);
        return promise_2;
    }

    // return Promise.reject('Valor menor que 10');
    return Promise.resolve(555);
}).then(value_2 => {
    console.log('This is the promise_2', value_2)
    return value_2;
});