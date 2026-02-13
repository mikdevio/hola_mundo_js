console.log("1510 Opciones fetch");

const url_jph = 'https://jsonplaceholder.typicode.com/todos/';


fetch(url_jph, {
    method: 'POST',     // PUT, PATCH, DELETE, GET
    body: JSON.stringify({title: 'Hello world...'}),
    headers: {
        'Content-Type': 'application/json',
        Authorization: 'Api key',
    },
    cache: 'no-cache', // default, reload, force-cache, only-if-cache
})
    .then(res => {
        if(res.ok) {
            // return res.json();
            return res.text();
        }
           
        return Promise.reject(res.status);
    })
    .then(data => {
        console.log(data);
    })
    .catch(msg => {
        console.log({msg});
    });