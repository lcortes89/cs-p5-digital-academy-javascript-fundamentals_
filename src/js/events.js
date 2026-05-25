
// Recuperar el elemento con el que se va a trabajar
const dataTypes = document.getElementById('data-types')
// const dataTypes = document.querySelector('#data-types')

console.log(dataTypes);
dataTypes.textContent = 'Hola'

// HTML Events
function htmlCall()
{
    console.log('llamando a una función desde el html')
}

// Javascript Properties
const btnTwo = document.getElementById('btn-two');

btnTwo.onclick = () => {
    console.log('Utilizando propiedad onclick')
}

// Javascript Listeners
const btnThree = document.getElementById('btn-three');

let meters = 100;

function callWithListener()
{
    meters += 100
    console.log(meters)
}

btnThree.addEventListener('click', callWithListener)

// event Object
const btnFour = document.getElementById('btn-four');

btnFour.addEventListener('click', (event) => {
    console.log(event.pageX)
    console.log(window);
})

const zone = document.getElementById('zone');

zone.addEventListener('mouseover', (e) => {
    console.log(`Eje X: ${e.clientX}. Eje Y: ${e.clientY}`)
})