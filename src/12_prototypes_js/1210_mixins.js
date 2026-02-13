console.log('Clase 1210 -> Mixins');

//1. Se crean funcionalidades independientes
let fly = {
    fly() {
        console.log("Flying ....");
    }
}

let walk = {
    walk() {
        console.log("Walking ....");
    }
}

let swim = {
    swim() {
        console.log("Swimming ....");
    }
}

let evacuate = {
    evacuate() {
        console.log("Evacuating ....");
    }
}

//2. Declarando clases a componer

// vuela, nada, camina, va al baño
function Duck () {}

// nada, camina, va al baño
function Dog () {}

// nada, camina y va al baño
function Fish () {}

// vuela pero no nada, camina o va al baño
function Plane () {}


//3. Componiendo funcionalidades JS

// Asignando funcionalidades a Duck
Object.assign(Duck.prototype, fly)
Object.assign(Duck.prototype, walk)
Object.assign(Duck.prototype, swim)
Object.assign(Duck.prototype, evacuate)

// Asignando funcionalidades a Dog
Object.assign(Dog.prototype, walk)
Object.assign(Dog.prototype, swim)
Object.assign(Dog.prototype, evacuate)

// Asignando funcionalidades a Fish
Object.assign(Fish.prototype, swim)
Object.assign(Fish.prototype, evacuate)

// Asignando funcionalidad a Plane
Object.assign(Plane.prototype, fly);

//4. Validando composición de funcionalidades
const duck_1 = new Duck()
const dog_1 = new Dog()
const fish_1 = new Fish()
const plane_1 = new Plane()

//5. Usando funcion mixin para asignar funcionalidades

// Cumple la misma funcion que el código del punto 3.
function mixin (Ctr, ...args){
    Object.assign(Ctr.prototype, ...args);
}

mixin(Duck, fly, walk, swim, evacuate);
mixin(Dog, walk, swim, evacuate);
mixin(Fish, swim, evacuate);
mixin(Plane, fly);