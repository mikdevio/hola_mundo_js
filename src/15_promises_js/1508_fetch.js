console.log("1508 Fetch data from API");

const url_jph = 'https://jsonplaceholder.typicode.com/todos/a';

// Nota: independientemente de si existe un error en el fetch
// siempre va a ser exitoso. Para manejar errores de retorno
// se usa la propiedad resolve.ok y catch
fetch(url_jph)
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