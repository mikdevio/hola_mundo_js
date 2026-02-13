console.log('Clase 1402 -> Listas y colecciones DOM');


let collection = document.getElementsByTagName('p');
let list = document.querySelectorAll('p');

console.log(collection, list);

// Accediendo mediante nombre
let item_1 = collection.namedItem("first_cell");
console.log(item_1)

// Accediendo mediante indice
let item_2 = collection.item(2)
console.log(item_2)

// Accediento mediante corchetes e indice
let item_3 = collection[2]
console.log(item_3)

// Iterando sobre elementos del NodeList
list.forEach(x => console.log(x));

// Creando un array iterator
let entries = list.entries()
console.log(entries)

// Obteniendo un objeto mediante .next()
console.log(entries.next());
console.log(entries.next());
console.log(entries.next());

// Obteniendo llaves y valores del NodeList como arrays iteradores
let keys = list.keys()
let values = list.values()

console.log(keys)
console.log(values)

// Iterando sobre arrays iteradores
keys.forEach(k => console.log(k));
values.forEach(v => console.log(v));