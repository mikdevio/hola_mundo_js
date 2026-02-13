console.log('Clase 1403 -> HTML elements');

// Creando elemento p y agregando texto
let el_1 = document.createElement("p");
el_1.innerText = "Elemento creado";
document.body.append(el_1);

// Agregando un elemento HTML como texto
let el_2 = document.createElement("p");
el_2.innerHTML= "<ul><li>Hola</li></ul>"
document.body.append(el_2);

// Cambiando estilo de elemento
el_1.style = 'background-color: blue; font-weight: bold; color: white;';

// Agregando clase a elemento
el_1.className = "par"
el_1.id = "my_par"

// Asignando propiedad personalizada
// el_1.my_property = "my prop";                // No sirve
el_1.setAttribute('my_property', 'my prop')     // Este sirve

//Obteniendo valor de atributo
console.log(el_1.getAttribute("my_property"));

// Verificando existencia de atributo
console.log(el_1.hasAttribute('my_property'))
