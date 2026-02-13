console.log('Clase 1405 -> Eventos DOM');

// Creando un formulario
let form = document.createElement('form');
form.id = 'my_form';

// Creando un campo de texto
let input = document.createElement('input');
input.setAttribute('type', 'text');

// Creando un boton
let btn = document.createElement('button');
btn.innerText = 'Enviar';

// Agregando el campo de texto y boton al formulario
form.append(input);
form.append(btn);

// Agregando el formulario al DOM
document.body.append(form);

// Evento mouseoenter del formulario
form.onmouseenter = (e) => {
    console.log("Mouse entering form", e);
}

// Evento mouseleave del formulario
form.onmouseleave = e => {
    console.log("Mouse leaving form", e);
}

// Evento onfocus del input
input.onfocus = e => {
    console.log("Input focused");
}

// Evento onblur del input
input.onblur = e => {
    console.log('Input unfocused');
}

// Evento onChange del input
input.onchange = (e) => {
    console.log('Input value changed:' , e.target.value);
}

// Asignacion directa de funcion a evento de elemento
btn.onclick = e => {
    e.preventDefault();
    console.log("Button clicked");
}

// Asignacion de funcion mediante eventListener
btn.addEventListener('click', e => {
    e.preventDefault();
    console.log('Button clicked');
})