/*1.1 Basandote en el array siguiente, crea una lista ul > li
dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

1.2 Elimina el elemento que tenga la clase .fn-remove-me.

1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento
h4 para el titulo y otro elemento img para la imagen.
const countries = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
elemento de la serie de divs.

1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
divs que elimine ese mismo elemento del html.*/

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela']

const newUl = document.createElement("ul")

for (let country of countries){
const newLi = document.createElement("li")
newLi.textContent = country
newUl.appendChild(newLi)
}

document.body.appendChild(newUl)

const borrar = document.querySelector(".fn-remove-me")
borrar.remove()

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola']

const divCoches = document.querySelector('div[data-function="printHere"]')
const ulCars = document.createElement("ul")
divCoches.appendChild(ulCars)
for (let car of cars){
    const li = document.createElement("li")
    li.textContent = car
    divCoches.appendChild(ulCars)
}

const divContainer = document.createElement("div")
for (let country of countriesWithImg) {
  const div = document.createElement("div")

  const h4 = document.createElement("h4")
  h4.textContent = country.title;

  const img = document.createElement("img")
  img.src = country.imgUrl
  img.alt = country.title

  div.appendChild(h4)
  div.appendChild(img)

  divContainer.appendChild(div)
}
document.body.appendChild(divContainer)

const btnDeleteLast = document.createElement("button")
btnDeleteLast.textContent = "Eliminar último div"
btnDeleteLast.addEventListener("click", () => {
  const divs = divContainer.querySelectorAll("div")
  if (divs.length > 0) {
    divs[divs.length - 1].remove()
  }
})
document.body.appendChild(btnDeleteLast)


for (let div of divContainer.querySelectorAll("div")) {
  const btnDelete = document.createElement("button")
  btnDelete.textContent = "Eliminar este div"
  btnDelete.addEventListener("click", () => {
    div.remove();
  })
  div.appendChild(btnDelete)
}