console.log("1507 Operadores Async y Await.");


let promise_1 = param_1 => new Promise((res, rej) => {
    // Doing something...
    const result = "Result promise_1";
    res(result);
});

let promise_2 = param_1 => new Promise((res, rej) => {
    res(param_1 + ' => processed in promise_2');
});

let promise_3 = (param_1, param_2) => new Promise((res, rej) => {
    setTimeout(res, 5000, param_1+ " " + param_2 + ' => processed in promese_3');
});

// Piramide de la muerte un antipatron
Promise.resolve('First param')
.then(res_a => {return promise_1(res_a)
    .then(res_b => {return promise_2(res_b)
        .then(() => {
            const res_c = promise_3(res_a, res_b);
            console.log(res_c);
        });
    })
})

// Alternativa 2: resestructurar promesas para devolver objetos
let promise_10 = param_1 => new Promise((res, rej) => {
    // Doing something...
    const result = "Result promise_1";
    res({context: result});
});

let promise_20 = ({context: param_1}) => new Promise((res, rej) => {
    res({context: {rest_b: param_1 + ' => processed in promise_2', rest_a: param_1}});
});

let promise_30 = ({context: {rest_a, rest_b}}) => new Promise((res, rej) => {
    setTimeout(res, 5000, rest_a+ " - " + rest_b + ' => processed in promese_3');
});

// Se evitaria la piramide de la muerte
Promise.resolve('First param')
    .then(res_a => promise_10(res_a))
    .then(res_b => promise_20(res_b))
    .then( context => {
        console.log(promise_30(context));
    });

// Alternativa 3: Usar Async and await
async function main() {
    try {
        const res_a = await Promise.resolve('First param');
        const res_b = await promise_1(res_a);
        const _ = await promise_2(res_b);
        const res_d = await promise_3(res_a, res_b);
        console.log(res_d);
    } catch (error) {
        console.log(error);
    }
}

main();