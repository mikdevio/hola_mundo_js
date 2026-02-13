console.log("1505 Parallel, any y allSettled.");

const promise_1 = Promise.resolve(3);
const promise_2 = 42;
const promise_3 = new Promise((resolve, reject) => {
    setTimeout(reject, 1000, 'The downloading process fail...');
});

// Ejecucion en paralelo hasta una de las promesas resuelva o rechace
Promise.any([promise_1, promise_2, promise_3])
.then(value => console.log({value}))
.catch(e => console.log({e}));

//  Ejecutar promesas en paralelo capturando la resolucion de todas en un Array. Esto evita el paso Catch
Promise.allSettled([promise_1, promise_2, promise_3])
.then(value => console.log({value}))
.catch(e => console.log({e}));