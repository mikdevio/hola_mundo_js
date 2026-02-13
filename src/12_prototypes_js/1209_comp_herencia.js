console.log('Clase 1209 -> Composición y herencia en JS');

// vuela, nada, camina, va al baño
function Duck () {}

// nada, camina, va al baño
function Dog () {}

// nada, camina y va al baño
function Fish () {}

// vuela pero no nada, camina o va al baño
function Plane () {}

// Agragar funcionalidads con herencia seria complejo
// ya que requeriria la creacion de una clase padre
// nase con las funcionalidades comunes entre todos
// los hijos, y luego parchar con las funcionalidades
// que no son comunes.

function Animal() {}

Animal.prototype.fly = function() {
    console.log("Flying...");
}

Animal.prototype.swim = function() {
    console.log("Swimming...");
}

Animal.prototype.walk = function() {
    console.log("Walking...");
}

Animal.prototype.evacuate = function() {
    console.log("Evacuating...");
}

Object.setPrototypeOf(Duck.prototype, Animal.prototype);

const duck_1 = new Duck();

console.log(duck_1);

// Al crear un objeto padre animal con todas las funcio-
// nalidades volar, nada, caminar y evacuar. Se deja fuera
// al objeto Plane (Avión) que solo vuela, y se da funciona
// lidades que algunos objetos no tienen como volar para un
// perro. Entonces la solucion es crear funcionalidades que
// luego pueden componer un objeto "Composición".