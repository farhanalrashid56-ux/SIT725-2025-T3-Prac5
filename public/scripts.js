const form = document.getElementById("movie-form");
const list = document.getElementById("movies-list");

async function loadMovies() {
  const res = await fetch("/api/movies");
  const movies = await res.json();
  list.innerHTML = "";
  movies.forEach(m => {
    const li = document.createElement("li");
    li.innerHTML = m.title + " (" + (m.year || "N/A") + ")";
    list.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  await fetch("/api/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  form.reset();
  loadMovies();
});

loadMovies();
