document.getElementById("zaloguj-btn").addEventListener("click", function () {
    const wpisanyKod = document.getElementById("pass-inp").value;
    const rezultat = document.getElementById("rezultat-box");

    if (wpisanyKod === "QWERTY") {
        rezultat.style.color = "green";
        rezultat.textContent = "Zalogowano poprawnie";
    } else {
        rezultat.style.color = "red";
        rezultat.textContent = "Błędne hasło - proszę spróbuj ponownie";
    }
});