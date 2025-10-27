/*Agrupa las películas de Star Wars por década de lanzamiento en un objeto donde las claves son las décadas y los valores son arrays de películas.

Utiliza bucles para lograrlo e imprime el objeto final por consola.*/

const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
];

let moviesByDecade = {}

for (let movie of starWarsMovies) {
  let year = movie.releaseYear
  let decade;
  
  if (year >= 1970 && year <= 1979) {
    decade = "1970s"
  } else if (year >= 1980 && year <= 1989) {
    decade = "1980s"
  } else if (year >= 1990 && year <= 1999) {
    decade = "1990s"
  } else if (year >= 2000 && year <= 2009) {
    decade = "2000s"
  } else if (year >= 2010 && year <= 2019) {
    decade = "2010s"
  } else if (year >= 2020 && year <= 2029) {
    decade = "2020s"
  }
  
  if (!moviesByDecade[decade]) {
    moviesByDecade[decade] = []
  }
  
  moviesByDecade[decade].push(movie)
}

console.log(moviesByDecade)