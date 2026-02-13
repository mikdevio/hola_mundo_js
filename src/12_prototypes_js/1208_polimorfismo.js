console.log('Clase 1208 -> Polimosfirmos en JS');

function Select() {}

Select.prototype.render = function() {
    console.log('Redering select...');
}

function Checkbox() {}

Checkbox.prototype.render = function() {
     console.log('Rendering checkbox...');
}

let components = [
    new Select(),
    new Checkbox(),
]

components.forEach(c=> c.render());