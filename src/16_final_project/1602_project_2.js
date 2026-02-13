console.log("1602 Proyecto final 2");

let serialize = target => Array.from(target.elements).reduce((acc, el) => {
        if(!el.name) return acc;
        acc[el.name] = el.value;
        return acc;
    }, {});

class User {

    static #url = "https://jsonplaceholder.typicode.com/users";
    static #users = [];
    static #ul = document.createElement('ul');
    static #form = document.createElement('form');

    constructor(data) {
        this.name = data.name;
        this.email = data.email;
    };

    static async getAll() {
        try {
            const res = await fetch(this.#url);
            if(!res.ok) throw res;
            this.#users = await res.json();
            return this.#users;

        } catch (error) {
            console.log('Error: ', error);
        }
    }

    static renderUser(user) {
        let li = document.createElement('li');
        let btn_div = document.createElement('div');
        let li_delete_button = document.createElement('button');
        let li_edit_button = document.createElement('button');
        
        li.innerHTML = user.name;
        li.className = "list-item";

        btn_div.className ="btn-div";
      
        li_delete_button.innerText = "Delete";
        li_delete_button.className = "del-button";

        li_edit_button.innerText = "Edit";
        li_edit_button.className = "edit-button";

        btn_div.appendChild(li_edit_button);
        btn_div.appendChild(li_delete_button);

        li.appendChild(btn_div);
        
        return li;
    }

    validate() {
        let errors = {};

        if(!this.name) {
            errors.name = "Name is requiered.";
        }

        if(!this.email) {
            errors.email = "Email is requiered.";
        }

        return errors;
    }

    static async save(user){
        try {
            const res = await fetch(this.#url, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(user),
            });

            const data = await res.json();
            // console.log(data);
            this.#users.unshift(data);
            this.#ul.prepend(this.renderUser(data));

        } catch (error) {
            console.log("Error", e);
        }
    }

    save() {
        // Método de clase
        return User.save(this);
    }
    
    static onSubmit(e){
        e.preventDefault();
        let data = serialize(e.target);
        // console.log(data);

        let user = new User(data);
        const errors = user.validate();

        if(Object.keys(errors).length > 0) {
            this.#form.innerHTML = this.formHTML({data, errors});
            return;
        }

        // Guardar datos
        user.save();
        this.#form.innerHTML = this.formHTML({data, errors:{}});
    }

    static formHTML({data, errors}){
        console.log(data)
        return `
        <form>
            <div>
                <label>Nombre:</label>
                <input name="name" type="text" value="${data.name}" />
                <span>${errors.name || ''}</span>
            </div>
            <div>
                <label>Email:</label>
                <input name="email" type="email" value="${data.email}" />
                <span>${errors.email || ''}</span>
            </div>
            <div>
                <button class="btn-form" type="submit">Send</button>
            </div>
        </form>
        `;
    }

    static renderForm(dataForm){
        this.#form.onsubmit = this.onSubmit.bind(this);
        this.#form.innerHTML = this.formHTML(dataForm);

        return this.#form;
    }

    static render() {
        this.#ul = document.createElement('ul');
        let users = this.#users;
        users.forEach(u => this.#ul.appendChild(this.renderUser(u)));
        
        return this.#ul;
    }

}

async function main() {

    const initialValue = {
        name:"",
        email:"",
    }

    const users = await User.getAll();
    const list_template = User.render();
    const form_template = User.renderForm({data: initialValue, errors: {}});
    
    console.log(form_template);
    console.log(list_template);

    document.body.append(form_template);
    document.body.append(list_template);
}

main();