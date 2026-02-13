console.log('Clase 1301 -> Clases en JS');

//1.  Clase definida en base a su método constructor
function User(name) {
    this.name = name;
    this.instance = function () {}
}

// Extension de clases con metodo login
User.prototype.login = function() {
    console.log('Logging user ...');
}

const user_1 = new User("usuario_1");


//2. Clase definida con la palabra reservada class

class UserBase {
    constructor(name) {
        this.name = name;
        this.instace = function() {}
    }

    // Método asignado a la clase no al prototipo
    talk = () => {
        console.log('Talking (UserBase) ...');
    }

    // Métodos asignados al prototipo de la clases

    login() {
        console.log("Logging in user (UserBase)");
    }

    logout() {
        console.log("Logging out user (UserBase)");
    }
}

const user_2 = new UserBase("usuario_2");