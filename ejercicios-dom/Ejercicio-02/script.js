/*2.1 Inserta dinamicamente en un html un div vacio con javascript.

2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un
	loop con javascript.

2.4 Inserta dinamicamente con javascript en un html una p con el
	texto 'Soy dinámico!'.

2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.

2.6 Basandote en el siguiente array crea una lista ul > li con
los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

2.7 Elimina todos los nodos que tengan la clase .fn-remove-me

2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
	Recuerda que no solo puedes insertar elementos con .appendChild.

2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase
	.fn-insert-here*/



    const newDiv = document.createElement("div")
   document.body.appendChild(newDiv)

   const newDiv2 = document.createElement("div")
   document.body.appendChild(newDiv2)

   const newP = document.createElement("p")
   newDiv2.appendChild(newP)

   const newDiv3 = document.createElement("div")
   document.body.appendChild(newDiv3)

   const newDiv4 = document.createElement("div")
for (let i = 0; i < 6 ; i++){
    const p = document.createElement("p")
    newDiv4.appendChild(p)
}

document.body.appendChild(newDiv4)

const pDinamic = document.createElement("p")
pDinamic.textContent = "Soy dinámico!"
document.body.appendChild(pDinamic)

const h2 = document.querySelector("h2.fn-insert-here")
h2.textContent = "Wubba Lubba dub dub"

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ul = document.createElement("ul")
for (let app of apps){
    const li = document.createElement("li")
    li.textContent = app
    ul.appendChild(li)
}
document.body.appendChild(ul)

const eDelete = document.querySelectorAll(".fn-remove-me")
for (const elementD of eDelete)
elementD.remove()

let voyEnMedio = document.querySelector("div.fn-insert-here")
voyEnMedio.insertAdjacentHTML("beforebegin", "<p>Voy en medio!</p>")

let voyDentro = document.querySelectorAll("div.fn-insert-here")
for (let div of voyDentro) {
    const p = document.createElement("p")
    p.textContent = "Voy dentro!"
    div.appendChild(p)
}