

function Entity () {}

Entity.prototype.save = function() {
    console.log("Saving from entity...");
}

function User() {}
// function Product() {}
// function Category() {}

Object.setPrototypeOf(User.prototype, Entity.prototype);

const user_1 = new User()

console.log('-> Original method save')
user_1.save()

// Sobre escribimos el metodo saves
User.prototype.save = function() {
    console.log('Saving from user...')
}

// Para acceder a la funcion .save en el protoripo
//  de la entidad se debe encadenar las referencias
// a los prototipos
console.log('-> Overrided method save')
user_1.save()

function getProto(obj) {
   return Object.getPrototypeOf(obj);
}

console.log('-> Looked for method save')
getProto(getProto(user_1)).save()