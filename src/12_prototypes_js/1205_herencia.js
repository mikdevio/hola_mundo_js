function User() {
    this.name = 'Miguel V.'
}

function Product() {
    this.name = 'Producto A';
}

 // !CONSTRUCCION NO VALIDA NO EXTENDIBLE O ESCALABLE
 // PORQUE SE DEFINE MANUALMENTE EN CADA OBJETO EL
 // MÉTODO .save()
User.prototype.save = function() {
    console.log('Saving user...');
};

Product.prototype.save = function() {
    console.log("Saving product...")
}

// LA MEJOR OPCION ES USAR HERENCIA CON PROTOTIPOS

// Opción 1: Asignar directamente el prototipo
// Se crea una clase 'function' Entity que tendra los
// métodos save y validate, y luego se extendera por 
// herencia de proptotipo a User y Product

function Entity(){}

Entity.prototype.save = function () {
    console.log("Saving... ", this.name);
};

Entity.prototype.validate = function () {
    console.log("Validating... ", this.name);
};

User.prototype = Entity.prototype;
// Product.prototype = Entity.prototype;

// Instanciando la clase User para verificación
const user = new User();
console.log(user);

// Opción 2: Asignar mediante método .create
User.prototype = Object.create(Entity.prototype);
User.prototype.constructor = User;

const user_1 = new User();
console.log(user_1)

// Opción 3: Forma moderna de asignar prototipos EMACS 6
Object.setPrototypeOf(Product.prototype, Entity.prototype);
const product_1 = new Product();
console.log(product_1);




