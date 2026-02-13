console.log('Clase 1407 -> Formularios DOM');

initialValues = {
    name: '',
    lastname: ''
}

let render = ({data, errors}) => {
    return `
    <form name="my_form">
        <div>
            <label>Nombre:</label>
            <input name="name" value="${data.name}"/>
            <span class="${Object.hasOwn(errors, 'name') ? 'error-field' : 'ok-field'}">${errors.name || '&#10003;'}</span>
        </div>
        <div>
            <label>Apellido:</label>
            <input name="lastname" value="${data.lastname}"/>
            <span class="${'lastname' in errors ? 'error-field' : 'ok-field'}">${errors.lastname || '&#10003;'}</span>
        </div>
        </div>
        <div>
            <button>Enviar</button>
        </div>
    </form>
    `
}

let validate = data => {
    let errors = {};
    if(!data.name){
        errors.name = "Obligatory field.";
    }
    if(!data.lastname){
        errors.lastname = "Obligatory field.";
    }
    return errors;
}

let form = document.createElement('form');
form.innerHTML = render({data: initialValues, errors: {}});
document.body.append(form);

form.addEventListener('submit', e => {
    e.preventDefault();
    let data = Array.from(e.target.elements).reduce((acc, el) => {
        if (!el.name) return acc;
        acc[el.name] = el.value;
        return acc;
    }, {});
    console.log(data);

   const errors = validate(data);
   console.log(errors);

   if(Object.keys(errors).length > 0) {
    let html = render({data: data, errors: errors});
    form.innerHTML = html;
   }
   else{
    let html = render({data: data, errors: {}});
    form.innerHTML = html;
   }
})