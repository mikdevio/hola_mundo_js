console.log('Clase 1404 -> Manipulando el DOM');

// Creando elemento (nodo)
let el_1 = document.createElement('p');
el_1.innerText = 'Created Element';

// Agregando nodo al final body
document.body.append(el_1);


// Eliminando nodo del body
el_1.remove();

// Agregar nodo al inicio del body
document.body.prepend(el_1);


// Creando elemento div
let div = document.createElement('div');
div.innerText = "I'm a div with text";

// Creando segundo elemento p
let el_2 = document.createElement('p');
el_2.innerText = "I'm a also a p with text";
document.body.append(el_2);

// Remplazando el_2 con un div
// Desde el elemento
el_1.replaceWith(div);

// Desde el nodo padre body
document.body.replaceChild(div, el_2);

// Otras formas de modificar nodos desde body
document.body.removeChild(div);
document.body.appendChild(el_1);


// document.body.insertBefore(el_1, div);
document.body.insertAdjacentElement('beforebegin', div);
document.body.insertAdjacentElement('afterbegin', div);
document.body.insertAdjacentElement('beforeend', div); 
document.body.insertAdjacentElement('afterend', div);

// Insertando elementos como texto o codigo HTML
document.body.insertAdjacentHTML();
document.body.insertAdjacentText();

