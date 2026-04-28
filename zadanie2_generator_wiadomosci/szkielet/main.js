const poleTekstowe = document.getElementById("tresc-opinii");
const licznik = document.getElementById("dlugosc-odp");

poleTekstowe.addEventListener("input", function () {
    const dlugosc = poleTekstowe.value.length;
    licznik.textContent = `Twoja wiadomość ma ${dlugosc} znaków.`;
});