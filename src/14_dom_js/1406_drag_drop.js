console.log('Clase 1406 -> Drag and Drop DOM');

let id;

function createDraggableElement()
{
    let span_1 = document.createElement('span');
    span_1.id = 'hi_form_001';
    span_1.innerText = 'Draggable';
    span_1.draggable = true;
    span_1.className = "drag"

    span_1.ondragstart = e => {
        id = e.target.id;
    }
    
    return span_1;
}

function createDropArea() {
    
    let drop_area_1 = document.createElement('div');
    drop_area_1.className = 'drop';
    
    // Automatización de eventos
    drop_area_1.addEventListener('dragenter', e => {
        e.target.style.background = "gray";
    });
    
    drop_area_1.addEventListener('dragleave', e => {
        e.target.style.background = "";
    });
    
    drop_area_1.ondragover = e => e.preventDefault();

    drop_area_1.ondrop = e => {
        e.target.appendChild(document.getElementById(id));
    };

    return drop_area_1;
}

// Creando elementos drag and drop
let drag_el_1 = createDraggableElement();
let drag_el_2 = createDraggableElement();
let drop_area_1 = createDropArea();
let drop_area_2 = createDropArea();


document.body.append(drag_el_1);
document.body.append(drag_el_2);
document.body.append(drop_area_1);
document.body.append(drop_area_2);
