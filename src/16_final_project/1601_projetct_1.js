console.log('1601 Final project');

(() => {
    // Construyendo el formulario
let render = data => {
    return `
        <form>
            <div>
                <label for="name">Name: </label>
                <input id="name" name="name" type="text" minlength="4" maxlength="24" required value="${data.name || ''}"/>
            </div>
            <div>
                <label for="email">Email: </label>
                <input id="email" name="email" type="email" minlength="4" maxlength="24" required value="${data.email || ''}"/>
            </div>
            <div>
                <button>Send</button>
            </div>
        </form>
    `;
};


// Creando lista de usuarios
let renderUserList = list =>{
    return `
    <div class="list-container">
        <span>Users (${list.length}):</span>
        <ul>
            ${list.map(element => `
                <li class="list-item"> 
                <span>${['Id: '+element.id, 'Name: '+element.name, 'Email:'+element.email].join(' => ')}</span>
                <div>
                    <button class="edit-button">Edit</button>
                    <button class="del-button">Delete</button>
                </div>
                </li> `).join('')}
        </ul>
    </div>
    `;
};

u_data = {name: "User1", email: "user1@email.com"};
u_list = ["Item 1", "Item 2"];

const form = document.createElement("form");
form.innerHTML = render({});
document.body.append(form);

const user_list = document.createElement("user_list")
user_list.innerHTML = renderUserList(u_list);
document.body.append(user_list);


// PARTE 2. Obteniendo lista de usarios de API
const url_jph = 'https://jsonplaceholder.typicode.com/users';

async function getUserData(){
    try {
        const res = await fetch(url_jph,  {
            method: 'GET',     // PUT, PATCH, DELETE, GET
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Api key',
            },
            cache: 'no-cache', // default, reload, force-cache, only-if-cache
        });

         if (!res.ok) throw new Error('Error en la red');

        const data = await res.json();
        return data;

    } catch (error) {
        console.log('Error', error);
        return [];
    }
};

// Rellenando la lista de usuarios
const user_data = getUserData()
    .then(data => {
        console.log(data);
        user_list.innerHTML = renderUserList(data);
    });

// Validando entradas de formulario


})();

