console.log('Clase 1307 -> Mixins con clases');


class Entity{
    constructor(id) {
        this.id = id;
        this.created_at = new Date();
    }

    save() {
        console.log('Saving entity ...')
    };
}

// Nueva funcionalidad para clase entity
const UpdateEntity = {
    update() {
        console.log("Updating entity ...")
    }
}

class User extends Entity {
    constructor(name) {
        super(Math.random().toString(20));
        this.name = name;
    }

    save() {
        console.log('Saving user ...');
    }

}
// Mixin funcionalidades para clases
const newProt = Object.assign(new Entity(), Entity, UpdateEntity);
Object.setPrototypeOf(User.prototype, newProt);

const user_1 = new User('user_1')
console.log(user_1)

user_1.save()