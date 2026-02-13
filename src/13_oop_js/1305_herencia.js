console.log('Clase 1305 -> Herencia con clases');

// Para herencia con clases se usa la palabra reservada
// extends

class Entity{
    constructor(id) {
        this.id = id;
        this.created_at = new Date();
    }

    save() {};
}

class User extends Entity {
    constructor(name) {
        super(Math.random().toString(20));
        this.name = name;
    }
}

const user_1 = new User('user_1')
console.log(user_1)
