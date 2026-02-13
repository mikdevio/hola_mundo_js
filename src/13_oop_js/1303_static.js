console.log('Clase 1303 -> Métodos estátaticos');

class Restaurant {
    constructor(name) {
        this.name = name;
    }

    getTimetable () {
        console.log("Timetable for today ...");
    }

    static getRestaurant(name) {
        return new Restaurant(name);
    }
}

// Instanciación usando el método constructor
const rest_1 = new Restaurant('rest_1');

// Instanciación usando el método estático
const rest_2 = Restaurant.getRestaurant('rest_2')