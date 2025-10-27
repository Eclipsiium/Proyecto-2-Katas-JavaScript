/*1.1 Usa querySelector para mostrar por consola el botón con la clase .showme

1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado

1.3 Usa querySelector para mostrar por consola todos los p

1.4 Usa querySelector para mostrar por consola todos los elementos con
	la clase.pokemon

1.5 Usa querySelector para mostrar por consola todos los elementos con
el atributo data-function="testMe".

1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo
data-function="testMe".*/



const boton = document.querySelector("button.showme")
console.log(boton)

const titulo = document.querySelector("h1#pillado")
console.log(titulo)

const allP = document.querySelectorAll("p")
console.log(allP)

const pokeClass = document.querySelectorAll(".pokemon")
console.log(pokeClass)

const data = document.querySelectorAll("[data-function='testMe']")
console.log(data)

const data3 = document.querySelectorAll("[data-function='testMe']")
console.log(data3[2])