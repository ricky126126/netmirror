
let movies = [
  {
    name: "friends",
    poster:
      "https://image.tmdb.org/t/p/original/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
    rating: "8.6",
    descripion :"A group of friends navigate the ups and downs of life and love in New York City."
  },

  {
    name: "Hereditary",
    poster:
      "https://m.media-amazon.com/images/M/MV5BOTU5MDg3OGItZWQ1Ny00ZGVmLTg2YTUtMzBkYzQ1YWIwZjlhXkEyXkFqcGdeQXVyNTAzMTY4MDA@._V1_.jpg",
    rating: "7.3",
    descripion :"A family is haunted by a mysterious presence after the death of their secretive grandmother."
  },

  {
    name: "conjuring last rites ",
    poster:
      "https://lh6.googleusercontent.com/proxy/HSZNGhxErObLZYalRI9sYTiymlZfDtWQlVHIuk9Zq7v3CyU4pQ-X4voFRVtbvtQeZfXhaPLXvLqDB1ROzaJ9tWaod_wYdJQ5OTejigezijYw",
    rating: "6.7",
    descripion :"A priest is called to perform an exorcism on a young girl, but the case takes a terrifying turn."
  },

  {
    name: "Jurassic World Fallen Kingdom ",
    poster:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYN4_1ByDL_1GpdOtsVQm8Of586hhLG3zuTg&s",
    rating: "6.9",
    descripion :"When the island's dormant volcano begins roaring to life, a team is sent to rescue the remaining dinosaurs from extinction."
  },

  {
    name: "wednesday",
    poster:
      "https://images-cdn.ubuy.co.in/63acbb052f2f3115856f4744-wednesday-movie-poster-tv-series-glossy.jpg",
    rating: "7.0",
    descripion :"Wednesday Addams navigates life as a student while mastering her psychic ability, solving mysteries, and dealing with her quirky family."
  },

  {
    name: "pk ",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTYzOTE2NjkxN15BMl5BanBnXkFtZTgwMDgzMTg0MzE@._V1_.jpg",
    rating: "8.1",
    descripion :"An alien lands on Earth and questions human customs, leading to humorous and thought-provoking situations."
  },

  {
    name: "Demon slayer",
    poster:
      "https://m.media-amazon.com/images/I/41gP+S8QQXL._AC_UF1000,1000_QL80_.jpg",
    rating: "7.8",
    descripion :"A young boy joins a group of demon slayers to avenge his family and protect humanity from demons."
  },

  {
    name: "toy story",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyMw@@._V1_FMjpg_UX1000_.jpg",
    rating: "8.8",
    descripion :"A group of toys come to life and embark on adventures while their owner is away."
  },

  {
    name: "Attack on titan",
    poster:
      "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10701949_b_v8_ah.jpg",
    rating: "9.1",
    descripion :"Humans fight for survival against giant humanoid creatures known as Titans that threaten to annihilate humanity."
  },

  {
    name: "Mad max",
    poster:
      "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10854488_p_v8_ac.jpg",
    rating: "8.2",
    descripion :"In a post-apocalyptic wasteland, a drifter teams up with a rebel to overthrow a tyrannical ruler and restore order."
  },

  {
    name: "Kingdom of the Planet of the Apes",
    poster:
      "https://lumiere-a.akamaihd.net/v1/images/ph_-_kotpota_chinaart_1sht_6b3f11d1.png",
    rating: "7",
    descripion :"In a future where intelligent apes dominate the Earth, a new threat emerges that could change the balance of power."
  },

  {
    name: "game of thrones",
    poster:
      "https://m.media-amazon.com/images/M/MV5BN2IzYzBiOTQtNGZmMi00NDI5LTgxMzMtN2EzZjA1NjhlOGMxXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg",
    rating: "9.6",
    descripion :"Noble families vie for control of the Seven Kingdoms of Westeros while an ancient enemy returns after being dormant for millennia."
  },
];



var allmovies = document.querySelector('#movieid')





function searchMovies(){

  var input = document.querySelector('#moviecrd').value.trim()

 if ( input != ''){
   var res = movies.filter(function(i){
    return i.name.toLowerCase().includes(input.toLowerCase())
  })
  movieRender(res)
 }else{
  movieRender(movies)
 }

}

function movieRender(data){
  
var sum = ''

if (data.length === 0) {
  allmovies.innerHTML = '<div class="empty-state">No movies found. Try a different search.</div>'
  return
}


data.forEach(function(i){
  sum = sum +  `
   <div class="movie">
            <div class="overlay">
                <div class="detail">
                    <h2> ${i.name} </h2>
                    <h3> ${i.rating} </h3>
                    <p> ${i.descripion}</p>
                </div>
                </div>
            <img class="poster" src="${i.poster}" alt="${i.name}">
        </div>`
})


allmovies.innerHTML = sum

}

movieRender(movies)