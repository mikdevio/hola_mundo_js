
// Usando metodo call para asignar herencia 
// desde la clase padre se usa .call y se le 
// asigna el parametro .entity

function Entity(entity) {
    this.id = Math.random().toString('20');
    this.entity = entity;
}

function User() {
    Entity.call(this, 'user');
    this.attrs = {
        name:'default user',
        email: 'default@email.com'
    }
}

const user_1 = new User()
console.log(user_1)