const selTowar = document.getElementById("sel-towar");
const inpWaga = document.getElementById("inp-waga");
const checkPremium = document.getElementById("check-premium");
const wynik = document.getElementById("wartosc-wyn");

function przeliczCene() {
    const cenaZaKg = Number(selTowar.value);
    const waga = Number(inpWaga.value);

    let suma = cenaZaKg * waga;

    if (checkPremium.checked) {
        suma *= 1.10;
    }

    wynik.textContent = suma.toFixed(2);
}

selTowar.addEventListener("change", przeliczCene);
inpWaga.addEventListener("input", przeliczCene);
checkPremium.addEventListener("change", przeliczCene);

przeliczCene();
