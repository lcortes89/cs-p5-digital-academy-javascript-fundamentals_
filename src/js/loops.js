// index = 0
let countries = ['spain', 'france', 'germany', 'italy'] // length = 4

// Exercise
// declarar un array de saludos con varios idiomas
const saludos = ['Hola','Hi','Salut']
// imprimir en consola todos los saludos en un Div

let person = {
    name: 'Pepe',
    pet: 'cat',
    hobby: 'baseball'
}

// console.log(countries);
// console.log(person);

// for
for (let index = 1; index <= countries.length; index++) {
    const country = countries[index - 1];
    // console.log(index + '. ' + country); concatenación
    // console.log(`${index}. ${country}`); template string
}

let hello = "Hola"

function renderDiv(msg) {
    let cardHtml = /* html */ `
    <div>${msg}</div>
    `
    // console.log(cardHtml);
}

renderDiv(hello);
hello = 'Hi'
renderDiv(hello);

// -----
// for ... in
for (const property in person) {
    // console.log(property + ': ' + person[property])
}

// foreach
countries.forEach((country, index) => {
    // console.log(country + ' index:' + index)
});

// Danger Zone
// while
let counter = 0;

while (counter < 10) {
    counter++;
    
    if (counter == 2) continue;
    if (counter == 4) break;
    
    // console.log(counter);
}

// Do ... while
let position = 0;
do {
    position++
    console.log(position + ': ' + 'hello')
} while (position < 5);
