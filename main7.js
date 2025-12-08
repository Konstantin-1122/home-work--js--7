/*for (var i = 0; i < 5; i++) {

    console.log(i);

}
console.log('==!==');
for (let i = 0; i < 5; i++){
    console.log(i);
}*/
//1.2


/*var message = 'test';

function example() {

    if (true) {

        var message = 'Hello, world!';

        console.log(message);

    }

    console.log(message); 

}
example();
console.log(message);

//console.log(example(message));
let mes_sage = 'test'
function example() {
    if (true) {
 let mes_sage = 'hello, world';
        console.log(mes_sage);
    }
    console.log(mes_sage);
}
example();

let meSsage = 'test'
function example() {
    if (true) {
 let meSsage = 'hello, world';
        console.log(meSsage);
    }
    console.log(meSsage);
}
example();


const message = 'test'

function example(){
    if(true){
        const message = 'hello, world'
    console.log(message);
    }
        console.log(message);
}
example();

let user = {
    name: "иван",
    surname: "smit",
}


delete user.name;
console.log(user);

function isEmpty(schedule){
    for(let key in schedule){
        return false;
    }
    return true;
}





console.log('---Завдання 2---')
//2
const person = {

    name: 'John',

    age: 25,

    occupation: 'Developer'
}

for( let key in person){
    console.log(person[key]);
}

 

console.log('---Завдання 3---');
//3


//Використовуючи for of  та for in  виведіть занчення з об'єктів які знаходяться в масиві
const students = [

    { name: 'Alice', age: 20, grade: 'A' },

    { name: 'Bob', age: 22, grade: 'B' },

    { name: 'Charlie', age: 21, grade: 'C' }

];
console.log(students);


console.log('---for of---');

for(let value of students){
    console.log(`name: ${value.name}, age: ${value.age}, grade: ${value.grade}`);
};



console.log('---for in---');


for(let key in students){
    console.log(students[key]);

}


Завдання 1.

Перепишіть цей код використовуючи let const~

// Замість var

for (var i = 0; i < 5; i++) {

    console.log(i);

}

// Замість var

var message = 'test';

function example() {

    if (true) {

        var message = 'Hello, world!';

        console.log(message);

    }

    console.log(message); // Виведе 'Hello, world!'

}

Завдання 2.

Використовуючи for in  виведіть значення з об'єктку в console.log

const person = {

    name: 'John',

    age: 25,

    occupation: 'Developer'

};

Завдання 3.

Використовуючи for of  та for in  виведіть занчення з об'єктів які знаходяться в масиві
const students = [

    { name: 'Alice', age: 20, grade: 'A' },

    { name: 'Bob', age: 22, grade: 'B' },

    { name: 'Charlie', age: 21, grade: 'C' }

];

 */



// Замість var

for (let i = 0; i < 5; i++) {

    console.log(i);

}