const uri = "../../data/todos.json"
const catsUri = 'https://api.thecatapi.com/v1/images/search?limit=10'

/* 
    Crear un pequeña galeria de imagenes de gatitos tiernos consumiendo api.thecatapi.com
*/

function app() {
    getData()
}

async function getData() {
    try {
        const response = await fetch(uri)

        if (!response.ok) {
            throw new Error('Error en la respuesta');
        }

        const data = await response.json()

        console.log(data);

        for (let index = 0; index < data.results.length; index++) {
            console.log(data.results[index].title);
        }

        data.results.forEach(element => {
            console.log(element.priority);
        });

        console.log(response.status);
    } catch (error) {
        throw new Error("Algo paso")
    }
}

app()

function old() {

    fetch('./data.json')
        .then(response => {
            console.log(response.status);
            return response.json();
        })
        .then(json => {
            console.log(json)

            for (let index = 0; index < json.results.length; index++) {
                console.log(json.results[index].title);
            }

        })
}