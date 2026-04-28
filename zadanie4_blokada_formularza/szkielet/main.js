const form = document.getElementById("rejestracja-klient");
const komunikat = document.getElementById("komunikator-b");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nick = document.getElementById("g-nazwa").value.trim();
    const mail = document.getElementById("g-mail").value.trim();

    let bledy = [];

    if (nick.length < 3) {
        bledy.push("Nick musi mieć co najmniej 3 znaki.");
    }

    if (!mail.includes("@")) {
        bledy.push("Adres e-mail musi zawierać znak '@'.");
    }

    if (bledy.length > 0) {
        komunikat.style.color = "red";
        komunikat.innerHTML = bledy.join("<br>");
    } else {
        komunikat.style.color = "green";
        komunikat.textContent = "Profil zatwierdzony";
    }
});