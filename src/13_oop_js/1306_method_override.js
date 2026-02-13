console.log('Clase 1306 -> Method override con clases');


class Entity{
    constructor(id) {
        this.id = id;
        this.created_at = new Date();
    }

    save() {
        console.log('Saving entity ...')
    };
}

class User extends Entity {
    constructor(name) {
        super(Math.random().toString(20));
        this.name = name;
    }

    // Sobre escritura de método save
    // prevalece el metodo mas próximo en la 
    // cadena de herencia
    save() {
        // super.save()   // Para acceder al método save de la clases Entity (padre)
        console.log("Saving user ...");
    }
}

const user_1 = new User('user_1')
console.log(user_1)

user_1.save()