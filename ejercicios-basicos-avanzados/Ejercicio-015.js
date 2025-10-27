/*Includes: Haz un bucle y muestra por consola todos aquellos valores del array que incluyan la palabra "Camiseta".

Usa la función .includes de javascript.*/

const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

function showShirts(list) {
     for (let product of list) {
       if (product.includes("Camiseta") || product.includes("camiseta")) {  //Me di cuenta que si no lo ponía en mayúsucla no funcionaba, así que lo solucioné a mí manera x)
         console.log(product);  
       }
     }
   }

   showShirts(products)
   //node Ejercicio-015.js