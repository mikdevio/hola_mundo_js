console.log('Clase 1401 -> selectores DOM');

// Seleccionando elemento HTML con ID
let rootElement =  document.getElementById('rootElement');
console.log(rootElement);

 // Observando todas las propiedadaes de elemento HTML
console.log(Object.getPrototypeOf(rootElement));

// Seleccionando elementos por clases
let listElements = document.getElementsByClassName("listElements")

// Observando propiedades de array de elementos HTML
console.log(listElements)

// Seleccionando elementos por nombre
let titleElement  = document.getElementsByName("title")

// Observando propiedades de array de elementos HTML (NodeList)
console.log(titleElement);

// Seleccionar elelento por nombre de etiqueta TagName 
let tagElements = document.getElementsByTagName("p");

// Observando propiedades de array de elementos HTML (HTML Collection)
console.log(tagElements);

// Seleccionar un solo elemento
let soloElement = document.querySelector("#rootElement")

console.log(soloElement);

// seleccionar todos los elementos con query

let allSoloElements = document.querySelectorAll("p")

console.log(allSoloElements);

// Diferencias entre getElementosByTagName y querySelectorAll para TagName

let plive = document.getElementsByTagName('p');
let pstatic = document.querySelectorAll('p');

console.log(plive, pstatic);

// creando nuevo parrafo
let newP = document.createElement('p');
document.body.append(newP);
console.log(plive, pstatic);
