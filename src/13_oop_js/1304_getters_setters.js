console.log('Clase 1304 -> Métodos get y set');

// Cuando se necesita validar la informción ingresada
// a una propiedad o realizar modificaciones a los valores
// obtenidos de las propiedades de una clases se usan los 
// métodos get y set.

class Restaurant {

    #timetable;

    constructor(name) {
        this.name = name;
    }

    get timetable() {
        return this.#timetable;
    }

    set timetable(value) {
        let date = new Date(value)
        let time = date.getTime()

        if (Number.isNaN(time)){
            throw new Error('Invalid date!')
        }
        this.#timetable = date;
    }

}

// Instanciación usando el método constructor
const rest_1 = new Restaurant('rest_1');

// Asignando valor de propiedad con método set
rest_1.timetable = "1 Dec 2015";

// Obteniendo valor de propiedad con método get
console.log(rest_1.timetable)

//Cambiando vlaor de la propiedad con método set
rest_1.timetable = "12 May 2021";
console.log(rest_1.timetable)