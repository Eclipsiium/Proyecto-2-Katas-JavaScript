/*1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el
evento click que ejecute un console log con la información del evento del click

1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.

1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.*/



const button = document.createElement("button")
button.id = "btnToClick"
button.textContent = "Click me!"
document.body.appendChild(button)

button.addEventListener('click', function(event) {
  console.log(event)
});

const input = document.createElement("input")
document.body.appendChild(input)

input.addEventListener('focus', function(event) {
  console.log(event.target.value)
})

const input2 = document.createElement("input")
document.body.appendChild(input2)

input2.addEventListener('input', function(event) {
  console.log(event.target.value)
})