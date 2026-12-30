const movieform = document.querySelector("#movieform");
const movieinput = document.querySelector("#movieinput");
const moviehub = document.querySelector("#moviehub");

movieform.addEventListener("submit", (e) => {
  e.preventDefault();
  let query = movieinput.value.trim();

  if (!query) {
    return;
  }
  console.log(query);
  searchmovie(query);
});
async function searchmovie(moviename) {

    moviehub.innerHTML = `<span class="loader"></span>`

     let response = await fetch( `http://www.omdbapi.com/?apikey=45af9fb3&s=${moviename}`,);
      let data = await response.json();
      console.log(data);
      if(data.Response === "True"){
        displaymovie(data.Search)
      }else{
        console.log(data.Error);
        moviehub.innerHTML = `<img src="https://indianmemetemplates.com/wp-content/uploads/dead-ACPPradyuman-smiling-531x350.jpg" 
        <p>Bsdk movie name shi daal barna CID uth jaegi</p> >`
        
      }
      
}

function displaymovie(movies) {
  
    moviehub.innerHTML = ""
    movies.forEach((movie)=> {
         const div = document.createElement("div")

         div.dataset.imdbID = movie.imdbID
         div.setAttribute("class", "movie-card")
          div.innerHTML =`  
            <div>
                <img src=${movie.Poster} alt="">
            </div>

            <div>
                <p>${movie.Title}</p>
                <p>${movie.Year}</p>
            </div>`
         moviehub.append(div)
    })  
}

moviehub.addEventListener("click", (e)=>{
    e.stopPropagation;
    const moviecard = e.target.closest(".movie-card")

    const imdbID = moviecard.dataset.imdbID

    location.href = `moviesdetails.html?id=${imdbID}`

    
})
