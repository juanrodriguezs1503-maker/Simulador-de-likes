const form = document.getElementById("postForm");
const feed = document.getElementById("feed");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;
    const imagen = document.getElementById("imagen").files[0];

    const imgURL = URL.createObjectURL(imagen);


    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${imgURL}">
        <h3>${titulo}</h3>
        <p>${descripcion}</p>
        <span class="like-btn">❤️</span> <span class="count">0</span> Likes
    `;

    const likeBtn = card.querySelector(".like-btn");
    const count = card.querySelector(".count");

    likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");

        if (likeBtn.classList.contains("liked")) {
            count.textContent = parseInt(count.textContent) + 1;
        } else {
            count.textContent = parseInt(count.textContent) - 1;
        }
    });

    feed.prepend(card);

    form.reset();
});
