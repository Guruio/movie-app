const apiKey = "44517455"

let currentPage = 1
let currentQuery = ""

/* SEARCH FUNCTION */

async function searchMovie(loadMore = false){

const query = document.getElementById("searchInput").value.trim()

if(query === ""){
alert("Enter a movie name")
return
}

if(!loadMore){
currentPage = 1
currentQuery = query
}

const moviesDiv = document.getElementById("movies")

if(!loadMore){
moviesDiv.innerHTML = "Loading..."
}

const url = `https://www.omdbapi.com/?s=${currentQuery}&page=${currentPage}&apikey=${apiKey}`

const response = await fetch(url)
const data = await response.json()

if(!loadMore){
moviesDiv.innerHTML = ""
}

if(data.Response === "False"){
moviesDiv.innerHTML = data.Error
return
}

/* SHOW LOAD MORE BUTTON */
document.getElementById("loadMoreBtn").style.display = "inline-block"

/* RENDER MOVIES */
data.Search.forEach(movie => {

const movieEl = document.createElement("div")
movieEl.classList.add("movie")

const poster = movie.Poster !== "N/A"
? movie.Poster
: "https://via.placeholder.com/150"

movieEl.innerHTML = `
<img src="${poster}">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
`

moviesDiv.appendChild(movieEl)

})

/* HIDE BUTTON IF NO MORE RESULTS */
if(data.Search.length < 10){
document.getElementById("loadMoreBtn").style.display = "none"
}

}

/* LOAD MORE */

function loadMore(){
currentPage++
searchMovie(true)
}

/* ENTER KEY */

document.getElementById("searchInput")
.addEventListener("keydown", function(e){
if(e.key === "Enter"){
searchMovie()
}
})