console.log('Clase 1302 -> Clases métodos y propiedads privadas');

// 1. Forma artificial de proteger propiedaes
function User(name_a) {
    let name = name_a;
    this.getName = function() {return name;}
}

const user_1 = new User('user_1');

// 2. Forma canonica de proteger propiedades y métodoss

class UserProtected {
    // Protegiendo propiedades

    #name;  // Se usa el simbolo # para definir como privado

    #talk() {}  // Metodo privado

    constructor(name){
        this.#name = name;
    }

    getName() {
        return this.#name;
    }
}

const user_2 = new UserProtected('user_2');
// las propiedaes o metodos privados no se pueden acceder
// desde la instacia

// console.log(user_2.#name)        // Error de acceso propiedad
// user_2.#talk()                   // Error de acceso método