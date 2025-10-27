/*Crea una función que, dada una lista de actores con su año de nacimiento, calcule su edad actual y retorne un nuevo array con los nombres de los actores y sus edades.

Averigua como hallar el año actual en tus cálculos.*/

const actors = [
  { name: 'Leonardo DiCaprio', born: 1974 },
  { name: 'Tom Hanks', born: 1956 },
  { name: 'Meryl Streep', born: 1949 },
  { name: 'Brad Pitt', born: 1963 },
  { name: 'Johnny Depp', born: 1963 },
  { name: 'Scarlett Johansson', born: 1984 },
  { name: 'Jennifer Lawrence', born: 1990 },
  { name: 'Denzel Washington', born: 1954 },
  { name: 'Morgan Freeman', born: 1937 },
  { name: 'Cate Blanchett', born: 1969 }
];

function calculateActorsAges(actors, currentYear) {
  let actorsWithAges = []
  
  for (let actor of actors) {
    let age = currentYear - actor.born
    
    actorsWithAges.push({
      name: actor.name,
      age: age
    })
  }
  
  return actorsWithAges;
}

console.log(calculateActorsAges(actors, 2025))

//Para mí tiene sentido no definir el año y poder ponerlo tú, siendo este ejercicio atemporal, así tienes como extra el saber qué años tenían en una fecha determinada