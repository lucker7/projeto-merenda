const emojis = document.querySelectorAll(".emoji");
const success = document.querySelector(".success");
const button = document.getElementById("submit");
const refeicaoSelect = document.getElementById("refeicao");
let rating = 0;

emojis.forEach(emoji => {
    emoji.addEventListener("click", () => {
        rating = emoji.getAttribute("data-value");
        emojis.forEach(e => e.classList.remove("selected"));
        emoji.classList.add("selected");
    });
});

button.addEventListener("click", () => {
    const refeicao = refeicaoSelect.value;
    const comentario = document.querySelector("textarea").value.trim();

    if (!refeicao) {
        alert("Por favor, selecione a refeição!");
        return;
    }
    if (rating === 0) {
        alert("Por favor, selecione uma nota!");
        return;
    }
    if (!comentario) {
        alert("Por favor, escreva um comentário!");
        return;
    }

    success.style.display = "block";


    setTimeout(() => {
        success.style.display = "none";
        refeicaoSelect.value = "";
        document.querySelector("textarea").value = "";
        emojis.forEach(e => e.classList.remove("selected"));
        rating = 0;
    }, 3000);
});
